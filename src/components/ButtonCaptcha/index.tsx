import { defineComponent, ref, computed } from 'vue';
import { Button, showSuccessToast, showToast, type ButtonProps } from 'vant';
import { useCountDown } from '@vant/use';

type Props = Partial<ButtonProps> & { fieldPhone?: string; phone: string; request: (params: any) => Promise<void>; extraParams?: Record<string, any> };

export const ButtonCaptcha = defineComponent(
    (props: Props, { attrs }) => {
        const loading = ref(false);
        const send = ref(false);
        const had = ref(false);

        const validatePhone = (phone: string) => /^1[3-9]\d{9}$/.test(phone);

        const countDown = useCountDown({
            time: 60 * 1000,
            onFinish: () => {
                send.value = false;
                countDown.reset();
            },
        });

        const remaining = computed(() => Math.floor(countDown.current.value?.total / 1000));

        const getCaptcha = async () => {
            const phone = props.phone;
            if (!validatePhone(phone)) {
                showToast({ message: '手机号码格式错误' });
                return;
            }
            loading.value = true;
            await props.request({ [props.fieldPhone || 'phone']: phone, ...props.extraParams }).finally(() => (loading.value = false));
            showSuccessToast({ message: '发送成功' });
            send.value = true;
            had.value = true;
            countDown.start();
        };

        return () => (
            <Button loading={loading.value} loading-text='发送中...' disabled={send.value} block round type='primary' {...attrs} onClick={getCaptcha}>
                {send.value ? `${remaining.value}秒后重新获取` : had.value ? '重新获取' : '获取验证码'}
            </Button>
        );
    },
    { name: 'ButtonCaptcha', props: ['fieldPhone', 'phone', 'request', 'extraParams'] }
);
