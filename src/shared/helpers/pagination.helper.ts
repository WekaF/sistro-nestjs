import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import {
  DataTableQuery,
  DataTableResponse,
  buildDataTableResponse,
} from '../../common/utils/datatable.helper';

export async function paginateDataTable<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  query: DataTableQuery,
  searchableColumns: string[] = [],
): Promise<DataTableResponse<T>> {
  const total = await qb.getCount();

  if (query.search && searchableColumns.length > 0) {
    const conditions = searchableColumns
      .map((col, i) => `${col} LIKE :search${i}`)
      .join(' OR ');
    const params = Object.fromEntries(
      searchableColumns.map((_, i) => [`search${i}`, `%${query.search}%`]),
    );
    qb.andWhere(`(${conditions})`, params);
  }

  const filtered = await qb.getCount();

  if (query.sortColumn) {
    qb.orderBy(query.sortColumn, query.sortDirection === 'desc' ? 'DESC' : 'ASC');
  }

  qb.skip(query.start ?? 0).take(query.length ?? 10);

  const data = await qb.getMany();

  return buildDataTableResponse(data, total, filtered, query.draw);
}
