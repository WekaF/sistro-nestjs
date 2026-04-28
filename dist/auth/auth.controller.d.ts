import type { JwtPayload } from '../common/decorators/current-user.decorator';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    me(user: JwtPayload): JwtPayload;
}
