import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class DataTableTiketDto {
  @ApiPropertyOptional({ example: 1 }) @IsOptional() draw?: number;
  @ApiPropertyOptional({ example: 0 }) @IsOptional() start?: number;
  @ApiPropertyOptional({ example: 10 }) @IsOptional() length?: number;
  @ApiPropertyOptional({ example: '' }) @IsOptional() search?: string;
  @ApiPropertyOptional({ description: 'guid posto' }) @IsOptional() posto?: string;
  @ApiPropertyOptional() @IsOptional() tujuan?: string;
  @ApiPropertyOptional() @IsOptional() transport?: string;
  @ApiPropertyOptional() @IsOptional() nopol?: string;
  @ApiPropertyOptional() @IsOptional() sopir?: string;
}

export class CreateTiketDto {
  @ApiProperty({ example: 'guid-posto', description: 'GUID posto' })
  @IsString() @IsNotEmpty()
  posto: string;

  @ApiProperty({ example: 'B 1234 ABC' })
  @IsString() @IsNotEmpty()
  nopol: string;

  @ApiProperty({ example: 'Budi Santoso' })
  @IsString() @IsNotEmpty()
  driver: string;

  @ApiProperty({ example: '123', description: 'ID Kuota shift (tiketno)' })
  @IsString() @IsNotEmpty()
  tiketno: string;

  @ApiProperty({ example: 10.5 })
  @IsNumber() @Min(0.01)
  qty: number;
}

export class DetailTiketDto {
  @ApiPropertyOptional({ example: 'BKG-001' })
  @IsOptional() @IsString()
  bookingno?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  id?: number;
}

export class UpdateTiketDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiPropertyOptional() @IsOptional() @IsString() position?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() statuspemuatan?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() statusticket?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() holdreason?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() updatedby?: string;
}

export class DeleteTiketDto {
  @ApiProperty({ example: 'BKG-001' })
  @IsString() @IsNotEmpty()
  bookingno: string;

  @ApiPropertyOptional({ example: 'Salah input' })
  @IsOptional() @IsString()
  deletereason?: string;
}

export class ChangeShiftDto {
  @ApiProperty({ example: 1 }) id: number;
  @ApiProperty({ example: 5, description: 'ID shift baru' }) idshift: number;
}
