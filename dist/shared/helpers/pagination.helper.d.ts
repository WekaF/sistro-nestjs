import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { DataTableQuery, DataTableResponse } from '../../common/utils/datatable.helper';
export declare function paginateDataTable<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, query: DataTableQuery, searchableColumns?: string[]): Promise<DataTableResponse<T>>;
