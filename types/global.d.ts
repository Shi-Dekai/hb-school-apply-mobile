import type { VNodeChild } from 'vue';

declare global {
    // vue
    type VueNode = VNodeChild | JSX.Element;

    // 拓展工具类
    type Writable<T> = {
        -readonly [P in keyof T]: T[P];
    };
    type Nullable<T> = T | null;
    type Recordable<T = any> = Record<string, T>;
    type Prettify<T> = { [P in keyof T]: T[P] } & {};
    type ReadonlyRecordable<T = any> = {
        readonly [key: string]: T;
    };
    type DeepPartial<T> = {
        [P in keyof T]?: DeepPartial<T[P]>;
    };
    declare type ObjectValues<T extends object> = T[keyof T];
    declare type ObjectKeys<T extends object> = keyof T;
    type TimeoutHandle = ReturnType<typeof setTimeout>;
    type IntervalHandle = ReturnType<typeof setInterval>;
    type Mutable<T> = {
        -readonly [P in keyof T]: T[P];
    };

    // 事件
    interface ChangeEvent extends Event {
        target: HTMLInputElement;
    }
    interface WheelEvent {
        path?: EventTarget[];
    }
}
