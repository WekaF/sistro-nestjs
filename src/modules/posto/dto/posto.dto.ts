import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class DataTablePostoDto {
  @ApiPropertyOptional({ example: 1 })  @IsOptional() draw?: number;
  @ApiPropertyOptional({ example: 0 })  @IsOptional() start?: number;
  @ApiPropertyOptional({ example: 10 }) @IsOptional() length?: number;
  @ApiPropertyOptional()                @IsOptional() search?: string;
  @ApiPropertyOptional({ description: 'Filter status: 1=aktif, 0=nonaktif' })
  @IsOptional() status?: string;
  @ApiPropertyOptional() @IsOptional() transport?: string;
  @ApiPropertyOptional() @IsOptional() wilayah?: string;
}

export class DetailPostoDto {
  @ApiPropertyOptional({ example: 'PO-2024-001' })
  @IsOptional() @IsString() noposto?: string;

  @ApiPropertyOptional({ example: 'uuid-posto' })
  @IsOptional() @IsString() guid?: string;
}

export class UpdatePostoDto {
  @ApiProperty({ example: 'PO-2024-001' })
  @IsString() @IsNotEmpty()
  noposto: string;

  @ApiProperty({ example: 100.5, description: 'Tonase baru (harus >= qtyrencana)' })
  @IsNumber() @Min(0)
  qty: number;

  @ApiProperty({ example: '2024-12-31' })
  @IsDateString()
  tglakhir: string;

  @ApiPropertyOptional({ example: '2024-11-30' })
  @IsOptional() @IsDateString()
  tgljatuhtempo?: string;
}

export class DeletePostoDto {
  @ApiProperty({ example: 'PO-2024-001' })
  @IsString() @IsNotEmpty()
  noposto: string;

  @ApiPropertyOptional({ example: 'Salah input data' })
  @IsOptional() @IsString()
  deletereason?: string;
}

export class ChangeMassStatusDto {
  @ApiProperty({ example: ['PO-001', 'PO-002'] })
  nopostoList: string[];
}

export class TiketBaruQueryDto {
  @ApiPropertyOptional({ example: '' })
  @IsOptional() @IsString() search?: string;
}
