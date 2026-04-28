export declare function ok<T>(data: T, message?: string): {
    success: boolean;
    message: string;
    data: T;
};
export declare function fail(message: string, errors?: unknown): {
    success: boolean;
    message: string;
    errors: {} | null;
};
