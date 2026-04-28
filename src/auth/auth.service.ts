import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { pbkdf2Sync } from 'crypto';
import { DataSource } from 'typeorm';
import type { JwtPayload } from '../common/decorators/current-user.decorator';
import { LoginDto } from './dto/login.dto';

interface AspNetUserRow {
  Id: string;
  UserName: string;
  PasswordHash: string;
  Email: string;
  PhoneNumber: string;
  fullname: string;
  company_code: string | null;
}

interface TransportRow {
  ID: number;
  username: string;
  kode: string;
  nama: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly dataSource: DataSource,
  ) {}

  async login(dto: LoginDto) {
    const { aspNetUser, transportCode } = await this.resolveUser(dto);

    const roles = await this.getRoles(aspNetUser.Id);

    const payload: JwtPayload = {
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
      expires_in: this.config.get<string>('jwt.expiresIn') ?? '8h',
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

  // ─── Resolve user — replikasi exact logic dari ApplicationOAuthProvider ───

  private async resolveUser(dto: LoginDto): Promise<{
    aspNetUser: AspNetUserRow;
    transportCode: string | null;
  }> {
    const { username, password, companyCode } = dto;

    let aspNetUser: AspNetUserRow | null = null;
    let transportCode: string | null = null;

    if (companyCode) {
      // Cari user dengan format {username}_{companyCode} di AspNetUsers
      const constructed = `${username.toLowerCase()}_${companyCode.toLowerCase()}`;
      aspNetUser = await this.findAspNetUser(constructed, companyCode);

      if (!aspNetUser) {
        // Fallback: cek apakah username ada di tabel Transport
        const transport = await this.findTransport(username);
        if (!transport) {
          throw new UnauthorizedException(
            'Anda tidak terdaftar di plant / company code ini.',
          );
        }
        // Transport user — gunakan username apa adanya
        aspNetUser = await this.findAspNetUserByName(username);
        transportCode = transport.kode;
      }
    } else {
      // Tanpa companyCode — wajib ada di tabel Transport
      const transport = await this.findTransport(username);
      if (!transport) {
        throw new UnauthorizedException(
          'Akun transportir tidak ditemukan. Jika Anda user internal, sertakan company code.',
        );
      }
      aspNetUser = await this.findAspNetUserByName(username);
      transportCode = transport.kode;
    }

    if (!aspNetUser) {
      throw new UnauthorizedException('Username atau password salah.');
    }

    // Verifikasi password (ASP.NET Identity v2/v3 PBKDF2)
    const valid = this.verifyAspNetPassword(password, aspNetUser.PasswordHash);
    if (!valid) {
      throw new UnauthorizedException('Username atau password salah.');
    }

    // Ambil transport code dari tabel Transport berdasarkan UserName (sama seperti ASP.NET)
    if (!transportCode) {
      const transport = await this.findTransport(aspNetUser.UserName);
      transportCode = transport?.kode ?? null;
    }

    return { aspNetUser, transportCode };
  }

  // ─── DB queries ───────────────────────────────────────────────────────────

  private async findAspNetUser(
    constructedUsername: string,
    companyCode: string,
  ): Promise<AspNetUserRow | null> {
    try {
      const rows = await this.dataSource.query<AspNetUserRow[]>(
        `SELECT TOP 1 Id, UserName, PasswordHash, Email, PhoneNumber,
                fullname, company_code
         FROM   AspNetUsers
         WHERE  LOWER(UserName) = LOWER(@0)
           AND  company_code    = @1`,
        [constructedUsername, companyCode],
      );
      return rows[0] ?? null;
    } catch (e) {
      throw new InternalServerErrorException('Gagal query AspNetUsers: ' + e);
    }
  }

  private async findAspNetUserByName(
    username: string,
  ): Promise<AspNetUserRow | null> {
    try {
      const rows = await this.dataSource.query<AspNetUserRow[]>(
        `SELECT TOP 1 Id, UserName, PasswordHash, Email, PhoneNumber,
                fullname, company_code
         FROM   AspNetUsers
         WHERE  UserName = @0`,
        [username],
      );
      return rows[0] ?? null;
    } catch (e) {
      throw new InternalServerErrorException('Gagal query AspNetUsers: ' + e);
    }
  }

  private async findTransport(username: string): Promise<TransportRow | null> {
    try {
      const rows = await this.dataSource.query<TransportRow[]>(
        `SELECT TOP 1 ID, username, kode, nama FROM Transport WHERE username = @0`,
        [username],
      );
      return rows[0] ?? null;
    } catch (e) {
      throw new InternalServerErrorException('Gagal query Transport: ' + e);
    }
  }

  private async getRoles(userId: string): Promise<string[]> {
    try {
      const rows = await this.dataSource.query<{ Name: string }[]>(
        `SELECT r.Name
         FROM   AspNetUserRoles ur
         JOIN   AspNetRoles r ON r.Id = ur.RoleId
         WHERE  ur.UserId = @0`,
        [userId],
      );
      return rows.map((r) => r.Name);
    } catch {
      return [];
    }
  }

  // ─── PBKDF2 verifier — kompatibel ASP.NET Identity v2 & v3 ───────────────

  private verifyAspNetPassword(plaintext: string, hashedPassword: string): boolean {
    try {
      const hashBytes = Buffer.from(hashedPassword, 'base64');
      const marker = hashBytes[0];

      if (marker === 0x00) {
        // Identity v2: PBKDF2-HMAC-SHA1, 1000 iterations, 16-byte salt, 20-byte subkey
        const salt = hashBytes.subarray(1, 17);
        const stored = hashBytes.subarray(17, 37);
        const derived = pbkdf2Sync(plaintext, salt, 1000, 20, 'sha1');
        return stored.equals(derived);
      }

      if (marker === 0x01) {
        // Identity v3: PBKDF2-HMAC-SHA256/512, variable iterations
        const prf = hashBytes.readUInt32BE(1);       // 1=SHA256, 2=SHA512
        const iterCount = hashBytes.readUInt32BE(5);
        const saltLen = hashBytes.readUInt32BE(9);
        const salt = hashBytes.subarray(13, 13 + saltLen);
        const stored = hashBytes.subarray(13 + saltLen);
        const algo = prf === 2 ? 'sha512' : 'sha256';
        const derived = pbkdf2Sync(plaintext, salt, iterCount, stored.length, algo);
        return stored.equals(derived);
      }

      return false;
    } catch {
      return false;
    }
  }
}
