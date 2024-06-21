import { defineStore } from 'pinia';
import { useLocalStorage } from '@src/utils/storage';
import type { UserInfo } from '@src/api/modules/auth';

export const useStoreUser = defineStore('user', () => {
    const token = useLocalStorage<string>('token', '');
    const userInfo = useLocalStorage<Partial<UserInfo>>('userInfo', {});
    const setToken = (_token: string) => {
        token.value = _token;
    };
    const setUserInfo = (_userInfo: UserInfo) => {
        userInfo.value = _userInfo;
    };

    const clearAuth = () => {
        token.value = '';
        userInfo.value = {};
    };

    return {
        token,
        userInfo,
        setToken,
        setUserInfo,
        clearAuth,
    };
});
