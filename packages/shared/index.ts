export const SHARED_CONSTANT = 'Flash ERP Shared';
// Export interfaces here
export interface ApiResponse<T> {
    data: T;
    message?: string;
    statusCode: number;
}
