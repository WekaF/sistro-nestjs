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
exports.ArmadaController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const datatable_helper_1 = require("../../common/utils/datatable.helper");
const armada_dto_1 = require("./dto/armada.dto");
const armada_service_1 = require("./armada.service");
let ArmadaController = class ArmadaController {
    armadaService;
    constructor(armadaService) {
        this.armadaService = armadaService;
    }
    getDataTable(query, user) {
        return this.armadaService.getDataTable(query, user.companyCode ?? undefined);
    }
    create(dto, user) {
        if (!dto.companyCode)
            dto.companyCode = user.companyCode ?? undefined;
        return this.armadaService.create(dto);
    }
    update(dto) {
        return this.armadaService.update(dto);
    }
    delete(id) {
        return this.armadaService.delete(id);
    }
};
exports.ArmadaController = ArmadaController;
__decorate([
    (0, common_1.Get)('datatable'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [datatable_helper_1.DataTableQuery, Object]),
    __metadata("design:returntype", void 0)
], ArmadaController.prototype, "getDataTable", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [armada_dto_1.CreateArmadaDto, Object]),
    __metadata("design:returntype", void 0)
], ArmadaController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [armada_dto_1.UpdateArmadaDto]),
    __metadata("design:returntype", void 0)
], ArmadaController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArmadaController.prototype, "delete", null);
exports.ArmadaController = ArmadaController = __decorate([
    (0, common_1.Controller)('armada'),
    __metadata("design:paramtypes", [armada_service_1.ArmadaService])
], ArmadaController);
//# sourceMappingURL=armada.controller.js.map