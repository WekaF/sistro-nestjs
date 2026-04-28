import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly jwtService;
    private readonly config;
    private readonly dataSource;
    constructor(jwtService: JwtService, config: ConfigService, dataSource: DataSource);
    login(dto: LoginDto): Promise<{
        access_token: string;
        token_type: string;
        expires_in: string;
        userid: string;
        username: string;
        fullname: string;
        email: string;
        phonenumber: string;
        companycode: string | null;
        transportcode: string | null;
        role: string;
        roles: string[];
    }>;
    private resolveUser;
    private findAspNetUser;
    private findAspNetUserByName;
    private findTransport;
    private getRoles;
    private verifyAspNetPassword;
}
