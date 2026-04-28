export declare class DataTableQuery {
    draw?: number;
    start?: number;
    length?: number;
    search?: string;
    sortColumn?: string;
    sortDirection?: 'asc' | 'desc';
}
export interface DataTableResponse<T> {
    draw: number;
    recordsTotal: number;
    recordsFiltered: number;
    data: T[];
}
export declare function buildDataTableResponse<T>(data: T[], total: number, filtered: number, draw?: number): DataTableResponse<T>;
