export declare class CreateArmadaDto {
    nopol: string;
    jenisArmada: string;
    companyCode?: string;
    keterangan?: string;
}
export declare class UpdateArmadaDto extends CreateArmadaDto {
    id: string;
}
