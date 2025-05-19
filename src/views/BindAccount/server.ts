import { request } from '@src/utils/request';

export interface BindAccount {
    phone: string;
    student_name: string;
    student_id_card_no: string;
    student_other_id_number: string;
}

export const checkPhone = (params: { phone: string }) =>
    request<{ result: boolean }>({
        url: '/api/parent/auth/check-phone',
        params,
        method: 'get',
    });

export const bindAccount = (data: Partial<BindAccount>) =>
    request({
        url: '/api/parent/auth/bind-phone-by-student',
        data,
        method: 'post',
    });

export const loginByStudent = (data: Partial<BindAccount>) =>
    request<{ token: string }>({
        url: '/api/parent/auth/login-by-student',
        data,
        method: 'post',
    });
