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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const crypto_1 = require("crypto");
const typeorm_1 = require("typeorm");
let AuthService = class AuthService {
    jwtService;
    config;
    dataSource;
    constructor(jwtService, config, dataSource) {
        this.jwtService = jwtService;
        this.config = config;
        this.dataSource = dataSource;
    }
    async login(dto) {
        const { aspNetUser, transportCode } = await this.resolveUser(dto);
        const roles = await this.getRoles(aspNetUser.Id);
        const payload = {
            sub: aspNetUser.Id,
            username: aspNetUser.UserName,
            fullname: aspNetUser.fullname ?? aspNetUser.UserName,
            email: aspNetUser.Email ?? '',
            companyCode: aspNetUser.company_code ?? null,
            transportCode: transportCode ?? null,
            roles,
        };
        const token = this.jwtService.sign(payload);
        return {
            access_token: token,
            token_type: 'Bearer',
            expires_in: this.config.get('jwt.expiresIn') ?? '8h',
            userid: aspNetUser.Id,
            username: aspNetUser.UserName,
            fullname: aspNetUser.fullname ?? aspNetUser.UserName,
            email: aspNetUser.Email ?? '',
            phonenumber: aspNetUser.PhoneNumber ?? '',
            companycode: aspNetUser.company_code ?? null,
            transportcode: transportCode ?? null,
            role: roles.join(', '),
            roles,
        };
    }
    async resolveUser(dto) {
        const { username, password, companyCode } = dto;
        let aspNetUser = null;
        let transportCode = null;
        if (companyCode) {
            const constructed = `${username.toLowerCase()}_${companyCode.toLowerCase()}`;
            aspNetUser = await this.findAspNetUser(constructed, companyCode);
            if (!aspNetUser) {
                const transport = await this.findTransport(username);
                if (!transport) {
                    throw new common_1.UnauthorizedException('Anda tidak terdaftar di plant / company code ini.');
                }
                aspNetUser = await this.findAspNetUserByName(username);
                transportCode = transport.kode;
            }
        }
        else {
            const transport = await this.findTransport(username);
            if (!transport) {
                throw new common_1.UnauthorizedException('Akun transportir tidak ditemukan. Jika Anda user internal, sertakan company code.');
            }
            aspNetUser = await this.findAspNetUserByName(username);
            transportCode = transport.kode;
        }
        if (!aspNetUser) {
            throw new common_1.UnauthorizedException('Username atau password salah.');
        }
        const valid = this.verifyAspNetPassword(password, aspNetUser.PasswordHash);
        if (!valid) {
            throw new common_1.UnauthorizedException('Username atau password salah.');
        }
        if (!transportCode) {
            const transport = await this.findTransport(aspNetUser.UserName);
            transportCode = transport?.kode ?? null;
        }
        return { aspNetUser, transportCode };
    }
    async findAspNetUser(constructedUsername, companyCode) {
        try {
            const rows = await this.dataSource.query(`SELECT TOP 1 Id, UserName, PasswordHash, Email, PhoneNumber,
                fullname, company_code
         FROM   AspNetUsers
         WHERE  LOWER(UserName) = LOWER(@0)
           AND  company_code    = @1`, [constructedUsername, companyCode]);
            return rows[0] ?? null;
        }
        catch (e) {
            throw new common_1.InternalServerErrorException('Gagal query AspNetUsers: ' + e);
        }
    }
    async findAspNetUserByName(username) {
        try {
            const rows = await this.dataSource.query(`SELECT TOP 1 Id, UserName, PasswordHash, Email, PhoneNumber,
                fullname, company_code
         FROM   AspNetUsers
         WHERE  UserName = @0`, [username]);
            return rows[0] ?? null;
        }
        catch (e) {
            throw new common_1.InternalServerErrorException('Gagal query AspNetUsers: ' + e);
        }
    }
    async findTransport(username) {
        try {
            const rows = await this.dataSource.query(`SELECT TOP 1 ID, username, kode, nama FROM Transport WHERE username = @0`, [username]);
            return rows[0] ?? null;
        }
        catch (e) {
            throw new common_1.InternalServerErrorException('Gagal query Transport: ' + e);
        }
    }
    async getRoles(userId) {
        try {
            const rows = await this.dataSource.query(`SELECT r.Name
         FROM   AspNetUserRoles ur
         JOIN   AspNetRoles r ON r.Id = ur.RoleId
         WHERE  ur.UserId = @0`, [userId]);
            return rows.map((r) => r.Name);
        }
        catch {
            return [];
        }
    }
    verifyAspNetPassword(plaintext, hashedPassword) {
        try {
            const hashBytes = Buffer.from(hashedPassword, 'base64');
            const marker = hashBytes[0];
            if (marker === 0x00) {
                const salt = hashBytes.subarray(1, 17);
                const stored = hashBytes.subarray(17, 37);
                const derived = (0, crypto_1.pbkdf2Sync)(plaintext, salt, 1000, 20, 'sha1');
                return stored.equals(derived);
            }
            if (marker === 0x01) {
                const prf = hashBytes.readUInt32BE(1);
                const iterCount = hashBytes.readUInt32BE(5);
                const saltLen = hashBytes.readUInt32BE(9);
                const salt = hashBytes.subarray(13, 13 + saltLen);
                const stored = hashBytes.subarray(13 + saltLen);
                const algo = prf === 2 ? 'sha512' : 'sha256';
                const derived = (0, crypto_1.pbkdf2Sync)(plaintext, salt, iterCount, stored.length, algo);
                return stored.equals(derived);
            }
            return false;
        }
        catch {
            return false;
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        typeorm_1.DataSource])
], AuthService);
//# sourceMappingURL=auth.service.js.map