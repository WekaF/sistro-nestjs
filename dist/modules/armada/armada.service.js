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
exports.ArmadaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let ArmadaService = class ArmadaService {
    dataSource;
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async getDataTable(query, companyCode) {
        const search = `%${query.search ?? ''}%`;
        const start = query.start ?? 0;
        const length = query.length ?? 10;
        const data = await this.dataSource.query(`SELECT * FROM Armada
       WHERE (@0 = '%%' OR Nopol LIKE @0 OR JenisArmada LIKE @0)
         AND (@1 IS NULL OR CompanyCode = @1)
       ORDER BY CreatedDate DESC
       OFFSET @2 ROWS FETCH NEXT @3 ROWS ONLY`, [search, companyCode ?? null, start, length]);
        const [{ total }] = await this.dataSource.query(`SELECT COUNT(*) AS total FROM Armada
       WHERE (@0 = '%%' OR Nopol LIKE @0 OR JenisArmada LIKE @0)
         AND (@1 IS NULL OR CompanyCode = @1)`, [search, companyCode ?? null]);
        return {
            draw: query.draw ?? 1,
            recordsTotal: Number(total),
            recordsFiltered: Number(total),
            data,
        };
    }
    async create(dto) {
        await this.dataSource.query(`INSERT INTO Armada (Nopol, JenisArmada, CompanyCode, Keterangan, CreatedDate)
       VALUES (@0, @1, @2, @3, GETDATE())`, [dto.nopol, dto.jenisArmada, dto.companyCode ?? null, dto.keterangan ?? null]);
        return { message: 'Armada berhasil ditambahkan' };
    }
    async update(dto) {
        await this.dataSource.query(`UPDATE Armada SET Nopol=@0, JenisArmada=@1, Keterangan=@2, UpdatedDate=GETDATE()
       WHERE Id=@3`, [dto.nopol, dto.jenisArmada, dto.keterangan ?? null, dto.id]);
        return { message: 'Armada berhasil diperbarui' };
    }
    async delete(id) {
        await this.dataSource.query(`DELETE FROM Armada WHERE Id=@0`, [id]);
        return { message: 'Armada berhasil dihapus' };
    }
};
exports.ArmadaService = ArmadaService;
exports.ArmadaService = ArmadaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], ArmadaService);
//# sourceMappingURL=armada.service.js.map