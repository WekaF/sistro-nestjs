import { DataSource } from 'typeorm';
import { DataTableQuery, DataTableResponse } from '../../common/utils/datatable.helper';
import { CreateArmadaDto, UpdateArmadaDto } from './dto/armada.dto';
export declare class ArmadaService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    getDataTable(query: DataTableQuery, companyCode?: string): Promise<DataTableResponse<any>>;
    create(dto: CreateArmadaDto): Promise<{
        message: string;
    }>;
    update(dto: UpdateArmadaDto): Promise<{
        message: string;
    }>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
