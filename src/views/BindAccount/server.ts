import { request } from '@src/utils/request';

export const checkPhone = (params: { phone: string }) =>
    request<{ result: boolean }>({
        url: '/api/parent/auth/check-phone',
        params,
        method: 'get',
    });
