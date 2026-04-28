import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import { ChangeShiftDto, CreateTiketDto, DataTableTiketDto, DeleteTiketDto, DetailTiketDto, UpdateTiketDto } from './dto/tiket.dto';
import { TiketService } from './tiket.service';
export declare class TiketController {
    private readonly tiketService;
    constructor(tiketService: TiketService);
    getAktif(user: JwtPayload): Promise<any>;
    getDataTable(dto: DataTableTiketDto, user: JwtPayload): Promise<{
        draw: number;
        recordsTotal: number;
        recordsFiltered: number;
        data: any;
    }>;
    detail(dto: DetailTiketDto): Promise<any>;
    create(dto: CreateTiketDto, user: JwtPayload): Promise<{
        success: boolean;
        bookingno: string;
        message: string;
    }>;
    update(dto: UpdateTiketDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    delete(dto: DeleteTiketDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    changeShift(dto: ChangeShiftDto, user: JwtPayload): Promise<{
        success: boolean;
        message: string;
    }>;
}
