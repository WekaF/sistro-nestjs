import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  ChangeShiftDto,
  CreateTiketDto,
  DataTableTiketDto,
  DeleteTiketDto,
  DetailTiketDto,
  UpdateTiketDto,
} from './dto/tiket.dto';

@Injectable()
export class TiketService {
  constructor(private readonly db: DataSource) {}

  // ─── GET tiket aktif (position bukan 00/07) ───────────────────────────────
  async getAktif(user: JwtPayload) {
    const rows = await this.db.query(
      `SELECT t.id, t.bookingno, t.tiketno, t.posto, t.idshift, t.idtransport,
              t.idproduk, p.Nama AS produkString, t.nopol, t.driver, t.qty,
              t.statuspemuatan, t.position, t.timesec, t.timekosong,
              t.timegudang, t.timemuat, t.timeisi, t.timeout,
              t.updatedby, t.updatedon, t.revised, t.validsecurity, t.validisi,
              t.emergencystatus, t.statusticket, t.holdreason, t.deletereason, t.pic
       FROM   Tiket t
       JOIN   Posto po  ON po.guid = t.posto
       LEFT   JOIN Produk p ON p.kode = t.idproduk
       WHERE  po.company_code = @0
         AND  t.position NOT IN ('00','07')
       ORDER  BY t.bookingno`,
      [user.companyCode],
    );
    return rows;
  }

  // ─── DataTable (server-side pagination) ──────────────────────────────────
  async getDataTable(dto: DataTableTiketDto, user: JwtPayload) {
    const search = `%${dto.search ?? ''}%`;
    const start = dto.start ?? 0;
    const length = dto.length ?? 10;

    const params: any[] = [
      user.companyCode,
      dto.posto || null,
      dto.tujuan || null,
      dto.transport || null,
      dto.nopol || null,
      dto.sopir || null,
      search,
    ];

    const baseWhere = `
      po.company_code = @0
      AND t.statuspemuatan != 'release'
      AND t.position != '00'
      AND (@1 IS NULL OR po.guid = @1)
      AND (@2 IS NULL OR gTujuan.Deskripsi = @2)
      AND (@3 IS NULL OR tr.nama = @3)
      AND (@4 IS NULL OR t.nopol = @4)
      AND (@5 IS NULL OR t.driver = @5)
      AND (@6 = '%%' OR t.posto LIKE @6 OR t.nopol LIKE @6 OR t.driver LIKE @6
           OR tr.nama LIKE @6 OR gTujuan.Deskripsi LIKE @6)
    `;

    const [countRow] = await this.db.query(
      `SELECT COUNT(*) AS total
       FROM   Tiket t
       JOIN   Posto po      ON po.guid     = t.posto
       LEFT   JOIN Transport tr  ON tr.kode  = po.transport
       LEFT   JOIN Gudang   gTujuan ON gTujuan.kode = po.tujuan
       WHERE  ${baseWhere}`,
      params,
    );

    const data = await this.db.query(
      `SELECT t.id, t.bookingno, t.tiketno, t.posto, t.nopol, t.driver,
              t.qty, t.position, t.statuspemuatan, t.statusticket,
              t.timesec, t.timekosong, t.timegudang, t.timemuat,
              t.timeisi, t.timeout, t.updatedon, t.updatedby,
              tr.nama AS transportString,
              pr.Nama  AS produkString,
              gAsal.Deskripsi  AS asal,
              gTujuan.Deskripsi AS tujuan,
              ms.keterangan AS positionString,
              ks.shift
       FROM   Tiket t
       JOIN   Posto po      ON po.guid     = t.posto
       LEFT   JOIN Transport tr  ON tr.kode  = po.transport
       LEFT   JOIN Produk   pr  ON pr.kode  = t.idproduk
       LEFT   JOIN Gudang   gAsal   ON gAsal.kode   = po.asal
       LEFT   JOIN Gudang   gTujuan ON gTujuan.kode = po.tujuan
       LEFT   JOIN M_Status ms  ON ms.kode  = t.position
       LEFT   JOIN Kuota4Shift ks ON ks.id = t.idshift
       WHERE  ${baseWhere}
       ORDER  BY t.timegudang ASC
       OFFSET @7 ROWS FETCH NEXT @8 ROWS ONLY`,
      [...params, start, length],
    );

    return {
      draw: dto.draw ?? 1,
      recordsTotal: Number(countRow.total),
      recordsFiltered: Number(countRow.total),
      data,
    };
  }

  // ─── Detail tiket ─────────────────────────────────────────────────────────
  async getDetail(dto: DetailTiketDto) {
    const rows = await this.db.query(
      `SELECT t.*, tr.nama AS transportString, pr.Nama AS produkString,
              gAsal.Deskripsi AS asal, gTujuan.Deskripsi AS tujuan,
              ms.keterangan AS positionString, ks.shift,
              po.qty AS qtyPOSTO, po.noposto
       FROM   Tiket t
       JOIN   Posto po      ON po.guid   = t.posto
       LEFT   JOIN Transport   tr ON tr.kode  = po.transport
       LEFT   JOIN Produk      pr ON pr.kode  = t.idproduk
       LEFT   JOIN Gudang gAsal   ON gAsal.kode   = po.asal
       LEFT   JOIN Gudang gTujuan ON gTujuan.kode = po.tujuan
       LEFT   JOIN M_Status ms ON ms.kode  = t.position
       LEFT   JOIN Kuota4Shift ks ON ks.id = t.idshift
       WHERE  t.bookingno = @0 OR t.id = @1`,
      [dto.bookingno ?? null, dto.id ?? null],
    );
    if (!rows.length) throw new BadRequestException('Tiket tidak ditemukan');
    return rows[0];
  }

  // ─── Buat tiket baru ──────────────────────────────────────────────────────
  async create(dto: CreateTiketDto, user: JwtPayload) {
    // Validasi posto
    const [posto] = await this.db.query(
      `SELECT TOP 1 guid, wilayah, transport, qty, qtyrencana FROM Posto WHERE guid = @0`,
      [dto.posto],
    );
    if (!posto) throw new BadRequestException('Posto tidak ditemukan.');

    // Validasi kuota shift dengan lock
    const [shift] = await this.db.query(
      `SELECT TOP 1 id, kuota, kuota_terpesan FROM Kuota4Shift WITH (UPDLOCK)
       WHERE id = @0 AND (kuota - kuota_terpesan) >= @1`,
      [Number(dto.tiketno), dto.qty],
    );
    if (!shift)
      throw new BadRequestException('Kuota shift tidak mencukupi atau tidak ditemukan.');

    // Generate booking number
    const bookingno = await this.generateBookingNo();

    // Insert tiket
    await this.db.query(
      `INSERT INTO Tiket
         (bookingno, tiketno, posto, tanggal, idshift, idtransport, nopol, driver,
          qty, statuspemuatan, position, updatedby, updatedon, statusticket, tanggalshift)
       VALUES
         (@0, @1, @2, GETDATE(), @3, @4, @5, @6,
          @7, 'antri', '01', @8, GETDATE(), 'aktif', CAST(GETDATE() AS DATE))`,
      [
        bookingno,
        dto.tiketno,
        dto.posto,
        shift.id,
        posto.transport,
        dto.nopol,
        dto.driver,
        dto.qty,
        user.username,
      ],
    );

    // Update kuota terpesan
    await this.db.query(
      `UPDATE Kuota4Shift SET kuota_terpesan = kuota_terpesan + @0 WHERE id = @1`,
      [dto.qty, shift.id],
    );

    // Update posto qtyrencana
    await this.db.query(
      `UPDATE Posto SET qtyrencana = ISNULL(qtyrencana,0) + @0, updatedon = GETDATE() WHERE guid = @1`,
      [dto.qty, dto.posto],
    );

    return { success: true, bookingno, message: 'Tiket berhasil dibuat.' };
  }

  // ─── Update tiket ─────────────────────────────────────────────────────────
  async update(dto: UpdateTiketDto, user: JwtPayload) {
    await this.db.query(
      `UPDATE Tiket
       SET    position = ISNULL(@0, position),
              statuspemuatan = ISNULL(@1, statuspemuatan),
              statusticket = ISNULL(@2, statusticket),
              holdreason = ISNULL(@3, holdreason),
              updatedby = @4,
              updatedon = GETDATE()
       WHERE  id = @5`,
      [
        dto.position ?? null,
        dto.statuspemuatan ?? null,
        dto.statusticket ?? null,
        dto.holdreason ?? null,
        user.username,
        dto.id,
      ],
    );
    return { success: true, message: 'Tiket berhasil diperbarui.' };
  }

  // ─── Hapus tiket ──────────────────────────────────────────────────────────
  async delete(dto: DeleteTiketDto, user: JwtPayload) {
    const [tiket] = await this.db.query(
      `SELECT id, tiketno, qty, posto FROM Tiket WHERE bookingno = @0`,
      [dto.bookingno],
    );
    if (!tiket) throw new BadRequestException('Tiket tidak ditemukan.');

    // Kembalikan kuota
    await this.db.query(
      `UPDATE Kuota4Shift SET kuota_terpesan = kuota_terpesan - @0 WHERE id = @1`,
      [tiket.qty, tiket.tiketno],
    );
    await this.db.query(
      `UPDATE Posto SET qtyrencana = ISNULL(qtyrencana,0) - @0, updatedon = GETDATE() WHERE guid = @1`,
      [tiket.qty, tiket.posto],
    );

    await this.db.query(
      `UPDATE Tiket SET position = '00', statusticket = 'deleted',
              deletereason = @0, updatedby = @1, updatedon = GETDATE()
       WHERE  bookingno = @2`,
      [dto.deletereason ?? '', user.username, dto.bookingno],
    );

    return { success: true, message: 'Tiket berhasil dihapus.' };
  }

  // ─── Ganti shift ─────────────────────────────────────────────────────────
  async changeShift(dto: ChangeShiftDto, user: JwtPayload) {
    const [shift] = await this.db.query(
      `SELECT id, kuota, kuota_terpesan FROM Kuota4Shift WHERE id = @0`,
      [dto.idshift],
    );
    if (!shift) throw new BadRequestException('Shift tidak ditemukan.');

    await this.db.query(
      `UPDATE Tiket SET idshift = @0, updatedby = @1, updatedon = GETDATE() WHERE id = @2`,
      [dto.idshift, user.username, dto.id],
    );
    return { success: true, message: 'Shift berhasil diubah.' };
  }

  // ─── Helper ───────────────────────────────────────────────────────────────
  private async generateBookingNo(): Promise<string> {
    try {
      const now = new Date();
      const yy = String(now.getFullYear()).slice(-2);
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const prefix = `BKG${yy}${mm}${dd}`;

      const [row] = await this.db.query(
        `SELECT TOP 1 bookingno FROM Tiket
         WHERE bookingno LIKE @0
         ORDER BY bookingno DESC`,
        [`${prefix}%`],
      );

      const seq = row ? parseInt(row.bookingno.slice(-4)) + 1 : 1;
      return `${prefix}${String(seq).padStart(4, '0')}`;
    } catch {
      throw new InternalServerErrorException('Gagal generate booking number.');
    }
  }
}
