export interface IResponse<T> {
    success: boolean;
    message?: string;
    data?: T | T[];
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
}
