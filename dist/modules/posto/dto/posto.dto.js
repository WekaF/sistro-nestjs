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
exports.TiketBaruQueryDto = exports.ChangeMassStatusDto = exports.DeletePostoDto = exports.UpdatePostoDto = exports.DetailPostoDto = exports.DataTablePostoDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class DataTablePostoDto {
    draw;
    start;
    length;
    search;
    status;
    transport;
    wilayah;
}
exports.DataTablePostoDto = DataTablePostoDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTablePostoDto.prototype, "draw", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTablePostoDto.prototype, "start", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTablePostoDto.prototype, "length", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTablePostoDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Filter status: 1=aktif, 0=nonaktif' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTablePostoDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTablePostoDto.prototype, "transport", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTablePostoDto.prototype, "wilayah", void 0);
class DetailPostoDto {
    noposto;
    guid;
}
exports.DetailPostoDto = DetailPostoDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'PO-2024-001' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DetailPostoDto.prototype, "noposto", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'uuid-posto' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DetailPostoDto.prototype, "guid", void 0);
class UpdatePostoDto {
    noposto;
    qty;
    tglakhir;
    tgljatuhtempo;
}
exports.UpdatePostoDto = UpdatePostoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PO-2024-001' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdatePostoDto.prototype, "noposto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100.5, description: 'Tonase baru (harus >= qtyrencana)' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdatePostoDto.prototype, "qty", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-12-31' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdatePostoDto.prototype, "tglakhir", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2024-11-30' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdatePostoDto.prototype, "tgljatuhtempo", void 0);
class DeletePostoDto {
    noposto;
    deletereason;
}
exports.DeletePostoDto = DeletePostoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PO-2024-001' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DeletePostoDto.prototype, "noposto", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Salah input data' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeletePostoDto.prototype, "deletereason", void 0);
class ChangeMassStatusDto {
    nopostoList;
}
exports.ChangeMassStatusDto = ChangeMassStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['PO-001', 'PO-002'] }),
    __metadata("design:type", Array)
], ChangeMassStatusDto.prototype, "nopostoList", void 0);
class TiketBaruQueryDto {
    search;
}
exports.TiketBaruQueryDto = TiketBaruQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TiketBaruQueryDto.prototype, "search", void 0);
//# sourceMappingURL=posto.dto.js.map