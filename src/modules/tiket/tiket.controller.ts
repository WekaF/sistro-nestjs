import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  ChangeShiftDto,
  CreateTiketDto,
  DataTableTiketDto,
  DeleteTiketDto,
  DetailTiketDto,
  UpdateTiketDto,
} from './dto/tiket.dto';
import { TiketService } from './tiket.service';

@ApiTags('Tiket')
@ApiBearerAuth('JWT')
@Controller('tiket')
export class TiketController {
  constructor(private readonly tiketService: TiketService) {}

  @Get('aktif')
  @ApiOperation({ summary: 'List tiket aktif (position bukan 00/07)' })
  getAktif(@CurrentUser() user: JwtPayload) {
    return this.tiketService.getAktif(user);
  }

  @Get('datatable')
  @ApiOperation({ summary: 'DataTable tiket — server-side pagination' })
  getDataTable(@Query() dto: DataTableTiketDto, @CurrentUser() user: JwtPayload) {
    return this.tiketService.getDataTable(dto, user);
  }

  @Post('detail')
  @ApiOperation({ summary: 'Detail tiket by bookingno atau id' })
  detail(@Body() dto: DetailTiketDto) {
    return this.tiketService.getDetail(dto);
  }

  @Post()
  @ApiOperation({ summary: 'Buat tiket baru (PostData)' })
  create(@Body() dto: CreateTiketDto, @CurrentUser() user: JwtPayload) {
    return this.tiketService.create(dto, user);
  }

  @Put()
  @ApiOperation({ summary: 'Update posisi / status tiket' })
  update(@Body() dto: UpdateTiketDto, @CurrentUser() user: JwtPayload) {
    return this.tiketService.update(dto, user);
  }

  @Delete()
  @ApiOperation({ summary: 'Hapus tiket (soft delete, kembalikan kuota)' })
  delete(@Body() dto: DeleteTiketDto, @CurrentUser() user: JwtPayload) {
    return this.tiketService.delete(dto, user);
  }

  @Put('shift')
  @ApiOperation({ summary: 'Ganti shift tiket' })
  changeShift(@Body() dto: ChangeShiftDto, @CurrentUser() user: JwtPayload) {
    return this.tiketService.changeShift(dto, user);
  }
}
