import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtPayload } from '../../common/decorators/current-user.decorator';
import { DataTableQuery } from '../../common/utils/datatable.helper';
import { CreateArmadaDto, UpdateArmadaDto } from './dto/armada.dto';
import { ArmadaService } from './armada.service';

@Controller('armada')
export class ArmadaController {
  constructor(private readonly armadaService: ArmadaService) {}

  @Get('datatable')
  getDataTable(
    @Query() query: DataTableQuery,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.armadaService.getDataTable(query, user.companyCode ?? undefined);
  }

  @Post()
  create(@Body() dto: CreateArmadaDto, @CurrentUser() user: JwtPayload) {
    if (!dto.companyCode) dto.companyCode = user.companyCode ?? undefined;
    return this.armadaService.create(dto);
  }

  @Put()
  update(@Body() dto: UpdateArmadaDto) {
    return this.armadaService.update(dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.armadaService.delete(id);
  }
}
