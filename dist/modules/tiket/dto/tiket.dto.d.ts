export declare class DataTableTiketDto {
    draw?: number;
    start?: number;
    length?: number;
    search?: string;
    posto?: string;
    tujuan?: string;
    transport?: string;
    nopol?: string;
    sopir?: string;
}
export declare class CreateTiketDto {
    posto: string;
    nopol: string;
    driver: string;
    tiketno: string;
    qty: number;
}
export declare class DetailTiketDto {
    bookingno?: string;
    id?: number;
}
export declare class UpdateTiketDto {
    id: number;
    position?: string;
    statuspemuatan?: string;
    statusticket?: string;
    holdreason?: string;
    updatedby?: string;
}
export declare class DeleteTiketDto {
    bookingno: string;
    deletereason?: string;
}
export declare class ChangeShiftDto {
    id: number;
    idshift: number;
}
