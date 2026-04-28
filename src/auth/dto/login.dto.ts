import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin', description: 'Username akun SISTRO' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: '********', description: 'Password akun' })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiPropertyOptional({
    example: 'PT001',
    description: 'Kode perusahaan (wajib untuk user rekanan/transportir)',
  })
  @IsOptional()
  @IsString()
  companyCode?: string;
}

export class LoginResponseDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  access_token: string;

  @ApiProperty({ example: 'Bearer' })
  token_type: string;

  @ApiProperty({ example: '8h' })
  expires_in: string;

  @ApiProperty({ example: 'john.doe' })
  username: string;

  @ApiProperty({ example: 'John Doe' })
  fullname: string;

  @ApiProperty({ example: 'john@pupuk-indonesia.com' })
  email: string;

  @ApiPropertyOptional({ example: 'PT001' })
  companycode: string | null;

  @ApiPropertyOptional({ example: 'TRK001' })
  transportcode: string | null;

  @ApiProperty({ example: ['Admin', 'Operator'] })
  roles: string[];
}
