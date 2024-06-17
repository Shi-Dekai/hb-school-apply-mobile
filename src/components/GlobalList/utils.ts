import type { CustomAxiosResponseData } from '@src/utils/request/types';

type ResponseData<T> = T[] | { list?: T[]; data?: T[]; paginate?: { total: number }; meta?: { total: number }; total?: number };

export interface ListPropsType<T> {
    request: (params?: any) => CustomAxiosResponseData<ResponseData<T>> | Promise<{ data: ResponseData<T> }>;
    immediateCheck?: boolean;
    definiteHeight?: boolean;
    pageSize?: number;
    limit?: number;
    itemKey?: keyof T;
    emptyDescription?: string;
    list?: VueNode;
    header?: VueNode;
    listItem?: (item: { item: T } & paginate) => VueNode;
    requestParams?: Record<string, any>;
    paginateFieldsName?: { page: string; size: string };
    onListChange?: (list: T[], originList: T[]) => void;
    onListGet?: (list: T[]) => void;
    onRefresh?: () => void;
}

export const emits = ['listGet', 'listChange', 'refresh'] as const;

export interface EmitsTypes<T> {
    refresh: () => {};
    listChange: (list: T[], originList: T[]) => {};
    listGet: (list: T[]) => {};
}

export const props = [
    'request',
    'immediateCheck',
    'definiteHeight',
    'pageSize',
    'limit',
    'itemKey',
    'emptyDescription',
    'list',
    'header',
    'listItem',
    'paginateFieldsName',
    'onRefresh',
    'onListGet',
    'onListUpdate',
] as const;

export interface paginate {
    page: number;
    size: number;
    total: number;
}
