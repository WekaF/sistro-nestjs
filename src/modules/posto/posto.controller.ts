import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  ChangeMassStatusDto,
  DataTablePostoDto,
  DeletePostoDto,
  DetailPostoDto,
  TiketBaruQueryDto,
  UpdatePostoDto,
} from './dto/posto.dto';
import { PostoService } from './posto.service';

@ApiTags('POSTO')
@ApiBearerAuth('JWT')
@Controller('posto')
export class PostoController {
  constructor(private readonly postoService: PostoService) {}

  @Get('tiket-baru')
  @ApiOperation({ summary: 'List POSTO aktif tersedia untuk booking tiket (per transportir)' })
  getTiketBaru(@Query() query: TiketBaruQueryDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.getTiketBaru(query, user);
  }

  @Get('datatable')
  @ApiOperation({ summary: 'DataTable POSTO — server-side pagination' })
  getDataTable(@Query() dto: DataTablePostoDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.getDataTable(dto, user);
  }

  @Post('detail')
  @ApiOperation({ summary: 'Detail POSTO by noposto atau guid' })
  detail(@Body() dto: DetailPostoDto) {
    return this.postoService.getDetail(dto);
  }

  @Put()
  @ApiOperation({ summary: 'Update tonase, tanggal akhir, dan tanggal jatuh tempo POSTO' })
  update(@Body() dto: UpdatePostoDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.update(dto, user);
  }

  @Delete()
  @ApiOperation({ summary: 'Hapus (soft delete) POSTO' })
  delete(@Body() dto: DeletePostoDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.delete(dto, user);
  }

  @Post('mass-activate')
  @ApiOperation({ summary: 'Aktifkan banyak POSTO sekaligus' })
  massActivate(@Body() dto: ChangeMassStatusDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.massActivate(dto, user);
  }

  @Post('mass-deactivate')
  @ApiOperation({ summary: 'Non-aktifkan banyak POSTO sekaligus' })
  massDeactivate(@Body() dto: ChangeMassStatusDto, @CurrentUser() user: JwtPayload) {
    return this.postoService.massDeactivate(dto, user);
  }
}
