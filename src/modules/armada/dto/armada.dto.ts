import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateArmadaDto {
  @IsString()
  @IsNotEmpty()
  nopol: string;

  @IsString()
  @IsNotEmpty()
  jenisArmada: string;

  @IsOptional()
  @IsString()
  companyCode?: string;

  @IsOptional()
  @IsString()
  keterangan?: string;
}

export class UpdateArmadaDto extends CreateArmadaDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}
