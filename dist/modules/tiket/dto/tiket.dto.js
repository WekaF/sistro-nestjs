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
exports.ChangeShiftDto = exports.DeleteTiketDto = exports.UpdateTiketDto = exports.DetailTiketDto = exports.CreateTiketDto = exports.DataTableTiketDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class DataTableTiketDto {
    draw;
    start;
    length;
    search;
    posto;
    tujuan;
    transport;
    nopol;
    sopir;
}
exports.DataTableTiketDto = DataTableTiketDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTableTiketDto.prototype, "draw", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 0 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTableTiketDto.prototype, "start", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 10 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DataTableTiketDto.prototype, "length", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'guid posto' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "posto", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "tujuan", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "transport", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "nopol", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DataTableTiketDto.prototype, "sopir", void 0);
class CreateTiketDto {
    posto;
    nopol;
    driver;
    tiketno;
    qty;
}
exports.CreateTiketDto = CreateTiketDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'guid-posto', description: 'GUID posto' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTiketDto.prototype, "posto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'B 1234 ABC' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTiketDto.prototype, "nopol", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Budi Santoso' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTiketDto.prototype, "driver", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123', description: 'ID Kuota shift (tiketno)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTiketDto.prototype, "tiketno", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10.5 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CreateTiketDto.prototype, "qty", void 0);
class DetailTiketDto {
    bookingno;
    id;
}
exports.DetailTiketDto = DetailTiketDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'BKG-001' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DetailTiketDto.prototype, "bookingno", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 1 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DetailTiketDto.prototype, "id", void 0);
class UpdateTiketDto {
    id;
    position;
    statuspemuatan;
    statusticket;
    holdreason;
    updatedby;
}
exports.UpdateTiketDto = UpdateTiketDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], UpdateTiketDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateTiketDto.prototype, "position", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateTiketDto.prototype, "statuspemuatan", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateTiketDto.prototype, "statusticket", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateTiketDto.prototype, "holdreason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateTiketDto.prototype, "updatedby", void 0);
class DeleteTiketDto {
    bookingno;
    deletereason;
}
exports.DeleteTiketDto = DeleteTiketDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'BKG-001' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DeleteTiketDto.prototype, "bookingno", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Salah input' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeleteTiketDto.prototype, "deletereason", void 0);
class ChangeShiftDto {
    id;
    idshift;
}
exports.ChangeShiftDto = ChangeShiftDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], ChangeShiftDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, description: 'ID shift baru' }),
    __metadata("design:type", Number)
], ChangeShiftDto.prototype, "idshift", void 0);
//# sourceMappingURL=tiket.dto.js.map