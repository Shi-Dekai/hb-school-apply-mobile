import { useStoreUser } from '@src/store/modules/user';
import type { InternalAxiosRequestConfig } from 'axios';

export const interceptorsAuth = {
    request: {
        onFulfilled: (config: InternalAxiosRequestConfig) => {
            const storeUser = useStoreUser();
            if (storeUser.token) {
                config.headers.Authorization = storeUser.token;
            }
            return config;
        },
    },
};
