import { BadRequestException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  ChangeMassStatusDto,
  DataTablePostoDto,
  DeletePostoDto,
  DetailPostoDto,
  TiketBaruQueryDto,
  UpdatePostoDto,
} from './dto/posto.dto';

@Injectable()
export class PostoService {
  constructor(private readonly db: DataSource) {}

  // ─── Posto tersedia untuk booking tiket baru (TiketBaru) ─────────────────
  async getTiketBaru(query: TiketBaruQueryDto, user: JwtPayload) {
    const search = `%${query.search ?? ''}%`;
    const today = new Date().toISOString().slice(0, 10);

    const rows = await this.db.query(
      `SELECT po.id, po.guid, po.noposto, po.tglposto, po.tglakhir,
              po.asal, gAsal.Deskripsi AS asalString,
              po.tujuan, gTujuan.Deskripsi AS tujuanString,
              po.transport, tr.nama AS transportString,
              po.produk, pr.Nama AS produkString,
              po.qty, po.qtyrencana, po.qtyrealisasi,
              (po.qty - po.qtyrencana) AS qtysisaBooking,
              (po.qty - po.qtyrealisasi) AS qtysisaRealisasi,
              po.status, po.cutoff, po.wilayah, mw.keterangan AS wilayahString,
              po.tgljatuhtempo, po.charter, po.tipe,
              CASE WHEN po.tipe IN ('POALL','POCLUSTER') THEN 'PO' ELSE 'SO' END AS poso
       FROM   Posto po
       LEFT   JOIN Gudang   gAsal   ON gAsal.kode   = po.asal
       LEFT   JOIN Gudang   gTujuan ON gTujuan.kode = po.tujuan
       LEFT   JOIN Transport tr     ON tr.kode       = po.transport
       LEFT   JOIN Produk    pr     ON pr.kode        = po.produk
       LEFT   JOIN M_Wilayah mw    ON mw.kode        = po.wilayah
       WHERE  po.status    = '1'
         AND  po.tglakhir >= @0
         AND  tr.username  = @1
         AND  (po.qty - po.qtyrencana) > 0
         AND  (@2 = '%%' OR po.noposto LIKE @2)
       ORDER  BY po.tglposto DESC`,
      [today, user.username, search],
    );
    return rows;
  }

  // ─── DataTable posto ─────────────────────────────────────────────────────
  async getDataTable(dto: DataTablePostoDto, user: JwtPayload) {
    const search = `%${dto.search ?? ''}%`;
    const start = dto.start ?? 0;
    const length = dto.length ?? 10;

    const params: any[] = [
      user.companyCode,
      dto.status ?? null,
      dto.transport ?? null,
      dto.wilayah ?? null,
      search,
    ];

    const baseWhere = `
      po.company_code = @0
      AND (@1 IS NULL OR po.status = @1)
      AND (@2 IS NULL OR tr.kode = @2)
      AND (@3 IS NULL OR po.wilayah = @3)
      AND (@4 = '%%' OR po.noposto LIKE @4 OR tr.nama LIKE @4 OR pr.Nama LIKE @4)
    `;

    const [{ total }] = await this.db.query(
      `SELECT COUNT(*) AS total
       FROM   Posto po
       LEFT   JOIN Transport tr ON tr.kode = po.transport
       LEFT   JOIN Produk    pr ON pr.kode = po.produk
       WHERE  ${baseWhere}`,
      params,
    );

    const data = await this.db.query(
      `SELECT po.id, po.guid, po.noposto, po.tglposto, po.tglakhir,
              po.asal, gAsal.Deskripsi AS asalString,
              po.tujuan, gTujuan.Deskripsi AS tujuanString,
              po.transport, tr.nama AS transportString,
              po.produk, pr.Nama AS produkString,
              po.qty, po.qtyrencana, po.qtyrealisasi,
              (po.qty - po.qtyrencana)   AS qtysisaBooking,
              (po.qty - po.qtyrealisasi) AS qtysisaRealisasi,
              (po.qtyrencana - po.qtyrealisasi) AS qtyIntransit,
              po.status,
              CASE po.status WHEN '1' THEN 'Aktif' ELSE 'Non Aktif' END AS statusString,
              po.updatedon, po.updatedby, po.cutoff,
              CASE WHEN po.cutoff IS NULL OR po.cutoff = '' THEN 'Belum Cut Off' ELSE 'Cut Off' END AS cutoffString,
              po.wilayah, mw.keterangan AS wilayahString,
              po.tgljatuhtempo, po.charter, po.tipe, po.company_code,
              CASE WHEN po.tipe IN ('POALL','POCLUSTER') THEN 'PO' ELSE 'SO' END AS poso
       FROM   Posto po
       LEFT   JOIN Transport tr     ON tr.kode       = po.transport
       LEFT   JOIN Produk    pr     ON pr.kode        = po.produk
       LEFT   JOIN Gudang    gAsal   ON gAsal.kode   = po.asal
       LEFT   JOIN Gudang    gTujuan ON gTujuan.kode = po.tujuan
       LEFT   JOIN M_Wilayah mw    ON mw.kode        = po.wilayah
       WHERE  ${baseWhere}
       ORDER  BY po.tglposto DESC
       OFFSET @5 ROWS FETCH NEXT @6 ROWS ONLY`,
      [...params, start, length],
    );

    return {
      draw: dto.draw ?? 1,
      recordsTotal: Number(total),
      recordsFiltered: Number(total),
      data,
    };
  }

  // ─── Detail posto ─────────────────────────────────────────────────────────
  async getDetail(dto: DetailPostoDto) {
    const [row] = await this.db.query(
      `SELECT po.id, po.guid, po.noposto, po.tglposto, po.tglakhir, po.tgljatuhtempo,
              po.asal, gAsal.Deskripsi AS asalString,
              po.tujuan, gTujuan.Deskripsi AS tujuanString,
              po.transport, tr.nama AS transportString,
              po.produk, pr.Nama AS produkString,
              po.qty, po.qtyrencana, po.qtyrealisasi,
              (po.qty - po.qtyrencana)   AS qtysisaBooking,
              (po.qty - po.qtyrealisasi) AS qtysisaRealisasi,
              CASE WHEN po.qty = 0 THEN 0
                   WHEN po.qtyrealisasi = 0 THEN 0
                   ELSE (po.qtyrencana / po.qty) * 100 END AS prosentase,
              po.status,
              CASE po.status WHEN '1' THEN 'Aktif' ELSE 'Non Aktif' END AS statusString,
              po.cutoff,
              CASE WHEN po.cutoff IS NULL OR po.cutoff = '' THEN 'Belum Cut Off' ELSE 'Cut Off' END AS cutoffString,
              po.wilayah, mw.keterangan AS wilayahString, po.wilayah AS wilayah2,
              po.Percepatan AS percepatan, po.IdGrupTruk AS gruptruk, po.tipe,
              CASE WHEN po.tipe IN ('POALL','POCLUSTER') THEN 'PO' ELSE 'SO' END AS poso
       FROM   Posto po
       LEFT   JOIN Transport tr     ON tr.kode       = po.transport
       LEFT   JOIN Produk    pr     ON pr.kode        = po.produk
       LEFT   JOIN Gudang    gAsal   ON gAsal.kode   = po.asal
       LEFT   JOIN Gudang    gTujuan ON gTujuan.kode = po.tujuan
       LEFT   JOIN M_Wilayah mw    ON mw.kode        = po.wilayah
       WHERE  po.noposto = @0 OR po.guid = @1`,
      [dto.noposto ?? null, dto.guid ?? null],
    );
    if (!row) throw new BadRequestException('Posto tidak ditemukan');
    return row;
  }

  // ─── Update posto (qty, tglakhir, tgljatuhtempo) ─────────────────────────
  async update(dto: UpdatePostoDto, user: JwtPayload) {
    const [posto] = await this.db.query(
      `SELECT qty, qtyrencana, tglposto, tgljatuhtempo FROM Posto WHERE noposto = @0`,
      [dto.noposto],
    );
    if (!posto) throw new BadRequestException('Posto tidak ditemukan.');

    if (new Date(dto.tglakhir) < new Date(posto.tglposto)) {
      throw new BadRequestException(
        `Tanggal akhir harus lebih dari ${posto.tglposto?.toLocaleDateString('id-ID')}`,
      );
    }
    if (dto.tgljatuhtempo && new Date(dto.tgljatuhtempo) < new Date(posto.tgljatuhtempo)) {
      throw new BadRequestException('Tanggal jatuh tempo tidak valid.');
    }
    if (dto.qty < posto.qtyrencana) {
      throw new BadRequestException('Tonase baru harus >= tonase yang sudah diambil.');
    }

    await this.db.query(
      `UPDATE Posto
       SET    qty = @0, tglakhir = @1, tgljatuhtempo = ISNULL(@2, tgljatuhtempo),
              updatedby = @3, updatedon = GETDATE()
       WHERE  noposto = @4`,
      [dto.qty, dto.tglakhir, dto.tgljatuhtempo ?? null, user.username, dto.noposto],
    );
    return { success: true, message: 'Posto berhasil diperbarui.' };
  }

  // ─── Soft delete posto ────────────────────────────────────────────────────
  async delete(dto: DeletePostoDto, user: JwtPayload) {
    const [posto] = await this.db.query(
      `SELECT noposto, status FROM Posto WHERE noposto = @0`,
      [dto.noposto],
    );
    if (!posto) throw new BadRequestException('Posto tidak ditemukan.');

    await this.db.query(
      `UPDATE Posto
       SET    deleted = '1', status = '0', updatedby = @0, updatedon = GETDATE()
       WHERE  noposto = @1`,
      [user.username, dto.noposto],
    );
    return { success: true, message: 'Posto berhasil dihapus.' };
  }

  // ─── Aktifkan massal ──────────────────────────────────────────────────────
  async massActivate(dto: ChangeMassStatusDto, user: JwtPayload) {
    for (const noposto of dto.nopostoList) {
      await this.db.query(
        `UPDATE Posto SET status = '1', updatedby = @0, updatedon = GETDATE() WHERE noposto = @1`,
        [user.username, noposto],
      );
    }
    return { success: true, message: `${dto.nopostoList.length} posto diaktifkan.` };
  }

  // ─── Non-aktifkan massal ──────────────────────────────────────────────────
  async massDeactivate(dto: ChangeMassStatusDto, user: JwtPayload) {
    for (const noposto of dto.nopostoList) {
      await this.db.query(
        `UPDATE Posto SET status = '0', updatedby = @0, updatedon = GETDATE() WHERE noposto = @1`,
        [user.username, noposto],
      );
    }
    return { success: true, message: `${dto.nopostoList.length} posto dinonaktifkan.` };
  }
}
