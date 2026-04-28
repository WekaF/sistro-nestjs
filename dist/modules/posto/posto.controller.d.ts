import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import { ChangeMassStatusDto, DataTablePostoDto, DeletePostoDto, DetailPostoDto, TiketBaruQueryDto, UpdatePostoDto } from './dto/posto.dto';
import { PostoService } from './posto.service';
export declare class PostoController {
    private readonly postoService;
    constructor(postoService: PostoService);
    getTiketBaru(query: TiketBaruQueryDto, user: JwtPayload): Promise<any>;
    getDataTable(dto: DataTablePostoDto, user: JwtPayload): Promise<{
        draw: number;
        recordsTotal: number;
        recordsFiltered: number;
        data: any;
    }>;
    detail(dto: DetailPostoDto): Promise<any>;
    update(dto: UpdatePostoDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    delete(dto: DeletePostoDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    massActivate(dto: ChangeMassStatusDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    massDeactivate(dto: ChangeMassStatusDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
}
