export declare class LoginDto {
    username: string;
    password: string;
    companyCode?: string;
}
export declare class LoginResponseDto {
    access_token: string;
    token_type: string;
    expires_in: string;
    username: string;
    fullname: string;
    email: string;
    companycode: string | null;
    transportcode: string | null;
    roles: string[];
}
