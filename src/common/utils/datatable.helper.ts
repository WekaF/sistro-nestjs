import { IsInt, IsOptional, IsString, Min } from 'class-validator';

/**
 * DTO untuk query DataTable (jQuery DataTables format).
 * Setiap endpoint yang punya DataTable pakai ini sebagai query.
 */
export class DataTableQuery {
  @IsOptional()
  @IsInt()
  @Min(0)
  draw?: number = 1;

  @IsOptional()
  @IsInt()
  @Min(0)
  start?: number = 0;

  @IsOptional()
  @IsInt()
  @Min(1)
  length?: number = 10;

  @IsOptional()
  @IsString()
  search?: string = '';

  @IsOptional()
  @IsString()
  sortColumn?: string;

  @IsOptional()
  @IsString()
  sortDirection?: 'asc' | 'desc' = 'asc';
}

export interface DataTableResponse<T> {
  draw: number;
  recordsTotal: number;
  recordsFiltered: number;
  data: T[];
}

export function buildDataTableResponse<T>(
  data: T[],
  total: number,
  filtered: number,
  draw = 1,
): DataTableResponse<T> {
  return { draw, recordsTotal: total, recordsFiltered: filtered, data };
}
