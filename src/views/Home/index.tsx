import { defineComponent, ref } from 'vue';
import { GupoTab, GupoTabs } from '@src/components/UI';
import './style.scss';
import { BottomButton } from '@src/components/BottomButton';
import HomeList from './components/HomeList';
import * as api from '@src/views/Home/server';
import { useRouter } from 'vue-router';
import { IconCustom } from 'gupo-icons-vue3';
import { showConfirmDialog } from 'vant';
import { useStoreUser } from '@src/store/modules/user';
import { showLoadingToast, showSuccessToast } from '@src/utils/toast';
import BackSchool from '@src/views/BackSchool';

export default defineComponent(
    () => {
        const storeUser = useStoreUser();
        const router = useRouter();
        const $HomeList = ref();
        const active = ref(0);
        const parentInfo = ref<Partial<{ nickname: string; leave_request_count: number }>>({});
        const tabs = ref([
            { title: '待审核', status: 1, count: 0, is_cancel: 0 },
            { title: '请假中', status: 2, leave_status: 1, count: 0, is_cancel: 0 },
            { title: '已结束', status: 2, leave_status: 2, count: 0, is_cancel: 0 },
            { title: '未通过', status: 3, count: 0, is_cancel: 0 },
            { title: '已作废', status: undefined, count: 0, is_cancel: 1 },
        ]);
        const getLeaveRecordCount = async () => {
            for (let i = 0; i < tabs.value.length; i++) {
                const item = tabs.value[i];
                // is_cancel: 0, // 是否撤销;0-否,1-是
                const { data } = await api.getLeaveRecord({ status: item.status, leave_status: item.leave_status, is_cancel: item.is_cancel });
                item.count = data?.paginate?.total;
            }
        };
        const getParentInfo = async () => {
            const { data } = await api.getParentInfo();
            parentInfo.value = data;
        };
        getParentInfo();
        getLeaveRecordCount();

        const revocation = (data: any) => {
            showConfirmDialog({
                title: '确认撤销?',
                message: '是否确认撤销请假',
            }).then(async () => {
                const { id } = data;
                const res = await api.leaveApprovalOrderCancel({ id });
                if (res.code === 200) showSuccessToast({ message: '撤销成功' });
                getLeaveRecordCount();
                $HomeList.value.init();
            });
        };
        return () => (
            <section class='home'>
                <div class='home-header'>
                    <div class='home-header-left'>
                        <p class='home-header-left-top'>
                            <span>你好</span>
                            {storeUser.studentInfo?.phone && <span>{`(${storeUser.studentInfo?.phone})`}</span>}
                        </p>
                        <p class='home-header-left-bottom'>
                            本年已提交 <span>{parentInfo.value.leave_request_count || '0'}</span> 次请假申请
                        </p>
                    </div>
                    <div
                        class='home-header-right'
                        onClick={() => {
                            showConfirmDialog({
                                title: '解除绑定',
                                message: '您是否确认解除当前就读学生的关联信息，确认后已关联的所有学生信息将解除',
                            }).then(() => {
                                showLoadingToast();
                                setTimeout(() => {
                                    storeUser.clearStudentInfo();
                                    storeUser.clearAuth();
                                    showSuccessToast('解绑成功');
                                    router.replace({ name: 'BindAccount' });
                                }, 1000);
                            });
                        }}
                    >
                        解除绑定
                        <IconCustom icon='right' />
                    </div>
                </div>
                <div class='home-main'>
                    <GupoTabs line-width={20} line-height={4}>
                        <GupoTab title={'请假管理'} name={'leave'}>
                            <GupoTabs v-model:active={active.value} line-width={20} line-height={4}>
                                {tabs.value.map(item => (
                                    <GupoTab title={`${item.title}(${item.count})`} name={item.title} key={item.title}>
                                        <HomeList
                                            ref={$HomeList}
                                            status={item.status}
                                            leaveStatus={item.leave_status}
                                            isCancel={item.is_cancel}
                                            onUpdateCount={() => getLeaveRecordCount()}
                                            onRevocation={data => revocation(data)}
                                        />
                                    </GupoTab>
                                ))}
                            </GupoTabs>
                            <BottomButton buttons={[{ text: '请假申请', onClick: () => router.push({ name: 'LeaveApply' }) }]} />
                        </GupoTab>
                        <GupoTab title={'返校管理'} name={'backSchool'}>
                            <BackSchool />
                        </GupoTab>
                    </GupoTabs>
                </div>
            </section>
        );
    },
    { name: 'Home' }
);
