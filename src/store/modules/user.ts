import { defineStore } from 'pinia';
import { useLocalStorage } from '@src/utils/storage';
import type { UserInfo } from '@src/api/modules/auth';
import type * as api from '@src/views/BindAccount/server';

export const useStoreUser = defineStore('user', () => {
    const token = useLocalStorage<string>('token', '');
    const userInfo = useLocalStorage<Partial<UserInfo>>('userInfo', {});
    const studentInfo = useLocalStorage<api.BindAccount | undefined>('studentInfo', undefined);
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

    const setStudentInfo = (_studentInfo: api.BindAccount) => {
        console.log('_studentInfo', _studentInfo);
        studentInfo.value = _studentInfo;
    };

    const clearStudentInfo = () => {
        studentInfo.value = undefined;
    };

    return {
        token,
        userInfo,
        studentInfo,
        setToken,
        setUserInfo,
        clearAuth,
        setStudentInfo,
        clearStudentInfo,
    };
});
