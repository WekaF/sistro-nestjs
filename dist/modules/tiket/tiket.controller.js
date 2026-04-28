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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TiketController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const tiket_dto_1 = require("./dto/tiket.dto");
const tiket_service_1 = require("./tiket.service");
let TiketController = class TiketController {
    tiketService;
    constructor(tiketService) {
        this.tiketService = tiketService;
    }
    getAktif(user) {
        return this.tiketService.getAktif(user);
    }
    getDataTable(dto, user) {
        return this.tiketService.getDataTable(dto, user);
    }
    detail(dto) {
        return this.tiketService.getDetail(dto);
    }
    create(dto, user) {
        return this.tiketService.create(dto, user);
    }
    update(dto, user) {
        return this.tiketService.update(dto, user);
    }
    delete(dto, user) {
        return this.tiketService.delete(dto, user);
    }
    changeShift(dto, user) {
        return this.tiketService.changeShift(dto, user);
    }
};
exports.TiketController = TiketController;
__decorate([
    (0, common_1.Get)('aktif'),
    (0, swagger_1.ApiOperation)({ summary: 'List tiket aktif (position bukan 00/07)' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "getAktif", null);
__decorate([
    (0, common_1.Get)('datatable'),
    (0, swagger_1.ApiOperation)({ summary: 'DataTable tiket — server-side pagination' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.DataTableTiketDto, Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "getDataTable", null);
__decorate([
    (0, common_1.Post)('detail'),
    (0, swagger_1.ApiOperation)({ summary: 'Detail tiket by bookingno atau id' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.DetailTiketDto]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Buat tiket baru (PostData)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.CreateTiketDto, Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update posisi / status tiket' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.UpdateTiketDto, Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Hapus tiket (soft delete, kembalikan kuota)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.DeleteTiketDto, Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "delete", null);
__decorate([
    (0, common_1.Put)('shift'),
    (0, swagger_1.ApiOperation)({ summary: 'Ganti shift tiket' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tiket_dto_1.ChangeShiftDto, Object]),
    __metadata("design:returntype", void 0)
], TiketController.prototype, "changeShift", null);
exports.TiketController = TiketController = __decorate([
    (0, swagger_1.ApiTags)('Tiket'),
    (0, swagger_1.ApiBearerAuth)('JWT'),
    (0, common_1.Controller)('tiket'),
    __metadata("design:paramtypes", [tiket_service_1.TiketService])
], TiketController);
//# sourceMappingURL=tiket.controller.js.map