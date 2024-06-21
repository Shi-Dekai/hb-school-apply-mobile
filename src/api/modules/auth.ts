import { request } from '@src/utils/request';

export const getUser = () =>
    request<{ name: string; age: number }>({
        url: '/admin/getmemberinfo',
        method: 'post',
        multiple: false,
    });

export interface UserInfo {
    openid: string;
    nickname: string;
    sex: number;
    language: string;
    city: string;
    province: string;
    country: string;
    headimgurl: string;
    privilege: any[];
}

export const authLogin = (params: { code: string }) =>
    request<{ token: string; userinfo: UserInfo }>({
        url: '/api/parent/auth/login',
        method: 'get',
        params,
    });
