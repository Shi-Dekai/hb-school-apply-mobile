import { defineComponent, ref } from 'vue';
import './style.scss';
import { BottomButton } from '@src/components/BottomButton';
import { GupoField, GupoForm } from '@src/components/UI';
import { IconCustom } from 'gupo-icons-vue3';
import { validateIDCard } from 'gupo-utils';
import * as api from './server';
import { showLoadingToast, showSuccessToast } from '@src/utils/toast';
import { useRouter } from 'vue-router';
import { useStoreUser } from '@src/store/modules/user';

export default defineComponent(
    () => {
        const storeUser = useStoreUser();
        const router = useRouter();
        const $form = ref();
        const formData = ref<Partial<api.BindAccount>>({});
        const submit = async () => {
            await $form.value?.validate();
            showLoadingToast();
            // await api.bindAccount(formData.value);
            await api.loginByStudent(formData.value);
            storeUser.setStudentInfo(formData.value as api.BindAccount);
            showSuccessToast('账号绑定成功');
            router.replace({ name: 'Home' });
        };
        return () => (
            <section class={'bindAccount'}>
                <header class={'bindAccount-header'}>
                    <p class={'bindAccount-header-welcome'}>欢迎使用萧山区学生健康管理系统：</p>
                    <p>初次使用前请根据以下要求绑定您的账号信息，我们会根据您提交的内容自动关联您在萧山区内学校（中幼小）就读的学生信息。</p>
                </header>
                <main class={'bindAccount-main'}>
                    <GupoForm ref={$form}>
                        <p class={'bindAccount-main-title'}>1、请填写您在萧山学校就读儿女的信息进行验证</p>
                        <p class={'bindAccount-main-subtitle'}>如您有多个学生在萧山就读，填写其一即可</p>
                        <GupoField
                            v-model={formData.value.student_name}
                            name='student_name'
                            label='在读学生姓名'
                            label-align='top'
                            placeholder='请输入在读学生姓名'
                            rules={[{ required: true, message: '请输入在读学生姓名' }]}
                        />
                        <GupoField
                            v-model={formData.value.student_id_card_no}
                            name='student_id_card_no'
                            label='在读学生身份证号'
                            label-align='top'
                            placeholder='请输入在读学生身份证号'
                            rules={[
                                {
                                    validator: value => (!value ? '请输入在读学生身份证号' : validateIDCard(value) || '请输入正确的身份证号'),
                                },
                            ]}
                        />
                        <GupoField
                            v-model={formData.value.student_other_id_number}
                            name='student_other_id_number'
                            label='在读学生其它证件号码'
                            label-align='top'
                            placeholder='请输入在读学生其它证件号码'
                        />
                        <p class={'bindAccount-main-title'}>2、请填写您在学校留存的您的联系手机号</p>
                        <GupoField
                            v-model={formData.value.phone}
                            name='phone'
                            label='您的联系手机号'
                            label-align='top'
                            placeholder='请输入您的联系手机号'
                            rules={[
                                {
                                    required: true,
                                    message: '请输入您的联系手机号',
                                    validator: async (value: string) => {
                                        const { data } = await api.checkPhone({ phone: value });
                                        return data.result || 'fail';
                                    },
                                },
                            ]}
                        >
                            {{
                                'error-message': ({ message }: { message: string }) =>
                                    message === 'fail' ? (
                                        <div class={'phoneError'}>
                                            <div class={'phoneError-header'}>
                                                <IconCustom icon='validateError' />
                                                <span class={'phoneError-header-title'}>验证失败</span>
                                            </div>
                                            <p class={'phoneError-content'}>系统未查询到与之匹配的联系方式，请与班主任确认留存的手机号是否正确</p>
                                        </div>
                                    ) : (
                                        message
                                    ),
                            }}
                        </GupoField>
                    </GupoForm>
                </main>
                <BottomButton buttons={[{ text: '提交', onClick: () => submit() }]} />
            </section>
        );
    },
    { name: 'BindAccount' }
);
