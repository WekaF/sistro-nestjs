export declare class DataTablePostoDto {
    draw?: number;
    start?: number;
    length?: number;
    search?: string;
    status?: string;
    transport?: string;
    wilayah?: string;
}
export declare class DetailPostoDto {
    noposto?: string;
    guid?: string;
}
export declare class UpdatePostoDto {
    noposto: string;
    qty: number;
    tglakhir: string;
    tgljatuhtempo?: string;
}
export declare class DeletePostoDto {
    noposto: string;
    deletereason?: string;
}
export declare class ChangeMassStatusDto {
    nopostoList: string[];
}
export declare class TiketBaruQueryDto {
    search?: string;
}
