import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import { DataTableQuery } from '../../common/utils/datatable.helper';
import { CreateArmadaDto, UpdateArmadaDto } from './dto/armada.dto';
import { ArmadaService } from './armada.service';
export declare class ArmadaController {
    private readonly armadaService;
    constructor(armadaService: ArmadaService);
    getDataTable(query: DataTableQuery, user: JwtPayload): Promise<import("../../common/utils/datatable.helper").DataTableResponse<any>>;
    create(dto: CreateArmadaDto, user: JwtPayload): Promise<{
        message: string;
    }>;
    update(dto: UpdateArmadaDto): Promise<{
        message: string;
    }>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
