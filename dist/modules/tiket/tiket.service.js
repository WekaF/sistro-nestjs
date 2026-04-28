"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TiketService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let TiketService = class TiketService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getAktif(user) {
        const rows = await this.db.query(`SELECT t.id, t.bookingno, t.tiketno, t.posto, t.idshift, t.idtransport,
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
       ORDER  BY t.bookingno`, [user.companyCode]);
        return rows;
    }
    async getDataTable(dto, user) {
        const search = `%${dto.search ?? ''}%`;
        const start = dto.start ?? 0;
        const length = dto.length ?? 10;
        const params = [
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
        const [countRow] = await this.db.query(`SELECT COUNT(*) AS total
       FROM   Tiket t
       JOIN   Posto po      ON po.guid     = t.posto
       LEFT   JOIN Transport tr  ON tr.kode  = po.transport
       LEFT   JOIN Gudang   gTujuan ON gTujuan.kode = po.tujuan
       WHERE  ${baseWhere}`, params);
        const data = await this.db.query(`SELECT t.id, t.bookingno, t.tiketno, t.posto, t.nopol, t.driver,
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
       OFFSET @7 ROWS FETCH NEXT @8 ROWS ONLY`, [...params, start, length]);
        return {
            draw: dto.draw ?? 1,
            recordsTotal: Number(countRow.total),
            recordsFiltered: Number(countRow.total),
            data,
        };
    }
    async getDetail(dto) {
        const rows = await this.db.query(`SELECT t.*, tr.nama AS transportString, pr.Nama AS produkString,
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
       WHERE  t.bookingno = @0 OR t.id = @1`, [dto.bookingno ?? null, dto.id ?? null]);
        if (!rows.length)
            throw new common_1.BadRequestException('Tiket tidak ditemukan');
        return rows[0];
    }
    async create(dto, user) {
        const [posto] = await this.db.query(`SELECT TOP 1 guid, wilayah, transport, qty, qtyrencana FROM Posto WHERE guid = @0`, [dto.posto]);
        if (!posto)
            throw new common_1.BadRequestException('Posto tidak ditemukan.');
        const [shift] = await this.db.query(`SELECT TOP 1 id, kuota, kuota_terpesan FROM Kuota4Shift WITH (UPDLOCK)
       WHERE id = @0 AND (kuota - kuota_terpesan) >= @1`, [Number(dto.tiketno), dto.qty]);
        if (!shift)
            throw new common_1.BadRequestException('Kuota shift tidak mencukupi atau tidak ditemukan.');
        const bookingno = await this.generateBookingNo();
        await this.db.query(`INSERT INTO Tiket
         (bookingno, tiketno, posto, tanggal, idshift, idtransport, nopol, driver,
          qty, statuspemuatan, position, updatedby, updatedon, statusticket, tanggalshift)
       VALUES
         (@0, @1, @2, GETDATE(), @3, @4, @5, @6,
          @7, 'antri', '01', @8, GETDATE(), 'aktif', CAST(GETDATE() AS DATE))`, [
            bookingno,
            dto.tiketno,
            dto.posto,
            shift.id,
            posto.transport,
            dto.nopol,
            dto.driver,
            dto.qty,
            user.username,
        ]);
        await this.db.query(`UPDATE Kuota4Shift SET kuota_terpesan = kuota_terpesan + @0 WHERE id = @1`, [dto.qty, shift.id]);
        await this.db.query(`UPDATE Posto SET qtyrencana = ISNULL(qtyrencana,0) + @0, updatedon = GETDATE() WHERE guid = @1`, [dto.qty, dto.posto]);
        return { success: true, bookingno, message: 'Tiket berhasil dibuat.' };
    }
    async update(dto, user) {
        await this.db.query(`UPDATE Tiket
       SET    position = ISNULL(@0, position),
              statuspemuatan = ISNULL(@1, statuspemuatan),
              statusticket = ISNULL(@2, statusticket),
              holdreason = ISNULL(@3, holdreason),
              updatedby = @4,
              updatedon = GETDATE()
       WHERE  id = @5`, [
            dto.position ?? null,
            dto.statuspemuatan ?? null,
            dto.statusticket ?? null,
            dto.holdreason ?? null,
            user.username,
            dto.id,
        ]);
        return { success: true, message: 'Tiket berhasil diperbarui.' };
    }
    async delete(dto, user) {
        const [tiket] = await this.db.query(`SELECT id, tiketno, qty, posto FROM Tiket WHERE bookingno = @0`, [dto.bookingno]);
        if (!tiket)
            throw new common_1.BadRequestException('Tiket tidak ditemukan.');
        await this.db.query(`UPDATE Kuota4Shift SET kuota_terpesan = kuota_terpesan - @0 WHERE id = @1`, [tiket.qty, tiket.tiketno]);
        await this.db.query(`UPDATE Posto SET qtyrencana = ISNULL(qtyrencana,0) - @0, updatedon = GETDATE() WHERE guid = @1`, [tiket.qty, tiket.posto]);
        await this.db.query(`UPDATE Tiket SET position = '00', statusticket = 'deleted',
              deletereason = @0, updatedby = @1, updatedon = GETDATE()
       WHERE  bookingno = @2`, [dto.deletereason ?? '', user.username, dto.bookingno]);
        return { success: true, message: 'Tiket berhasil dihapus.' };
    }
    async changeShift(dto, user) {
        const [shift] = await this.db.query(`SELECT id, kuota, kuota_terpesan FROM Kuota4Shift WHERE id = @0`, [dto.idshift]);
        if (!shift)
            throw new common_1.BadRequestException('Shift tidak ditemukan.');
        await this.db.query(`UPDATE Tiket SET idshift = @0, updatedby = @1, updatedon = GETDATE() WHERE id = @2`, [dto.idshift, user.username, dto.id]);
        return { success: true, message: 'Shift berhasil diubah.' };
    }
    async generateBookingNo() {
        try {
            const now = new Date();
            const yy = String(now.getFullYear()).slice(-2);
            const mm = String(now.getMonth() + 1).padStart(2, '0');
            const dd = String(now.getDate()).padStart(2, '0');
            const prefix = `BKG${yy}${mm}${dd}`;
            const [row] = await this.db.query(`SELECT TOP 1 bookingno FROM Tiket
         WHERE bookingno LIKE @0
         ORDER BY bookingno DESC`, [`${prefix}%`]);
            const seq = row ? parseInt(row.bookingno.slice(-4)) + 1 : 1;
            return `${prefix}${String(seq).padStart(4, '0')}`;
        }
        catch {
            throw new common_1.InternalServerErrorException('Gagal generate booking number.');
        }
    }
};
exports.TiketService = TiketService;
exports.TiketService = TiketService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], TiketService);
//# sourceMappingURL=tiket.service.js.map