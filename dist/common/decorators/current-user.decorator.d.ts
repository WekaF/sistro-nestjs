export interface JwtPayload {
    sub: string;
    username: string;
    fullname: string;
    email: string;
    companyCode: string | null;
    transportCode: string | null;
    roles: string[];
}
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
