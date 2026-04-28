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
exports.PostoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const posto_dto_1 = require("./dto/posto.dto");
const posto_service_1 = require("./posto.service");
let PostoController = class PostoController {
    postoService;
    constructor(postoService) {
        this.postoService = postoService;
    }
    getTiketBaru(query, user) {
        return this.postoService.getTiketBaru(query, user);
    }
    getDataTable(dto, user) {
        return this.postoService.getDataTable(dto, user);
    }
    detail(dto) {
        return this.postoService.getDetail(dto);
    }
    update(dto, user) {
        return this.postoService.update(dto, user);
    }
    delete(dto, user) {
        return this.postoService.delete(dto, user);
    }
    massActivate(dto, user) {
        return this.postoService.massActivate(dto, user);
    }
    massDeactivate(dto, user) {
        return this.postoService.massDeactivate(dto, user);
    }
};
exports.PostoController = PostoController;
__decorate([
    (0, common_1.Get)('tiket-baru'),
    (0, swagger_1.ApiOperation)({ summary: 'List POSTO aktif tersedia untuk booking tiket (per transportir)' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.TiketBaruQueryDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "getTiketBaru", null);
__decorate([
    (0, common_1.Get)('datatable'),
    (0, swagger_1.ApiOperation)({ summary: 'DataTable POSTO — server-side pagination' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.DataTablePostoDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "getDataTable", null);
__decorate([
    (0, common_1.Post)('detail'),
    (0, swagger_1.ApiOperation)({ summary: 'Detail POSTO by noposto atau guid' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.DetailPostoDto]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "detail", null);
__decorate([
    (0, common_1.Put)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update tonase, tanggal akhir, dan tanggal jatuh tempo POSTO' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.UpdatePostoDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Hapus (soft delete) POSTO' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.DeletePostoDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "delete", null);
__decorate([
    (0, common_1.Post)('mass-activate'),
    (0, swagger_1.ApiOperation)({ summary: 'Aktifkan banyak POSTO sekaligus' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.ChangeMassStatusDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "massActivate", null);
__decorate([
    (0, common_1.Post)('mass-deactivate'),
    (0, swagger_1.ApiOperation)({ summary: 'Non-aktifkan banyak POSTO sekaligus' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [posto_dto_1.ChangeMassStatusDto, Object]),
    __metadata("design:returntype", void 0)
], PostoController.prototype, "massDeactivate", null);
exports.PostoController = PostoController = __decorate([
    (0, swagger_1.ApiTags)('POSTO'),
    (0, swagger_1.ApiBearerAuth)('JWT'),
    (0, common_1.Controller)('posto'),
    __metadata("design:paramtypes", [posto_service_1.PostoService])
], PostoController);
//# sourceMappingURL=posto.controller.js.map