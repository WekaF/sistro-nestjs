import { DataSource } from 'typeorm';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import { ChangeShiftDto, CreateTiketDto, DataTableTiketDto, DeleteTiketDto, DetailTiketDto, UpdateTiketDto } from './dto/tiket.dto';
export declare class TiketService {
    private readonly db;
    constructor(db: DataSource);
    getAktif(user: JwtPayload): Promise<any>;
    getDataTable(dto: DataTableTiketDto, user: JwtPayload): Promise<{
        draw: number;
        recordsTotal: number;
        recordsFiltered: number;
        data: any;
    }>;
    getDetail(dto: DetailTiketDto): Promise<any>;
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
    private generateBookingNo;
}
