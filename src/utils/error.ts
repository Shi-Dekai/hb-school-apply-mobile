import { showToast } from '@src/utils/toast';
import { showDialog } from '@src/utils/dialog';

export class CustomError extends Error {
    constructor(...params: any) {
        super(...params);

        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, CustomError);
        }
        this.name = 'CustomError';
        // Custom debugging information
        // @ts-ignore
        this.date = new Date();
    }
}

export class DialogError extends Error {
    constructor(...params: any) {
        super(...params);

        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, DialogError);
        }
        this.name = 'DialogError';
        // Custom debugging information
        showDialog({ title: '提示', message: params[0] || '未知错误', ...params[1] }).then(() => {
            params[1]?.confirm?.();
        });
    }
}

export class ToastError extends Error {
    constructor(...params: any) {
        super(...params);

        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ToastError);
        }
        this.name = 'ToastErrorToastError';
        // Custom debugging information
        showToast({ message: params[0] || '未知错误', ...params[1] });
    }
}
