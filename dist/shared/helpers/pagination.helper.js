"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateDataTable = paginateDataTable;
const datatable_helper_1 = require("../../common/utils/datatable.helper");
async function paginateDataTable(qb, query, searchableColumns = []) {
    const total = await qb.getCount();
    if (query.search && searchableColumns.length > 0) {
        const conditions = searchableColumns
            .map((col, i) => `${col} LIKE :search${i}`)
            .join(' OR ');
        const params = Object.fromEntries(searchableColumns.map((_, i) => [`search${i}`, `%${query.search}%`]));
        qb.andWhere(`(${conditions})`, params);
    }
    const filtered = await qb.getCount();
    if (query.sortColumn) {
        qb.orderBy(query.sortColumn, query.sortDirection === 'desc' ? 'DESC' : 'ASC');
    }
    qb.skip(query.start ?? 0).take(query.length ?? 10);
    const data = await qb.getMany();
    return (0, datatable_helper_1.buildDataTableResponse)(data, total, filtered, query.draw);
}
//# sourceMappingURL=pagination.helper.js.map