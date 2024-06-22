import { defineComponent, ref } from 'vue';
import { GupoTab, GupoTabs } from '@src/components/UI';
import './style.scss';
import { BottomButton } from '@src/components/BottomButton';
import HomeList from './components/HomeList';
import * as api from '@src/views/Home/server';
import { useRouter } from 'vue-router';
import { useStoreUser } from '@src/store/modules/user';

export default defineComponent(
    () => {
        const router = useRouter();
        const active = ref(0);
        const storeUser = useStoreUser();
        const tabs = ref([
            { title: '请假中', status: 2, count: 0 },
            { title: '待审核', status: 1, count: 0 },
            { title: '已结束', status: 4, count: 0 },
            { title: '未通过', status: 3, count: 0 },
        ]);
        const getLeaveRecordCount = async () => {
            for (let i = 0; i < tabs.value.length; i++) {
                const item = tabs.value[i];
                const { data } = await api.getLeaveRecord({ status: item.status });
                item.count = data.paginate.total;
            }
        };
        getLeaveRecordCount();
        return () => (
            <section class='home'>
                <div class='home-header'>
                    <div class='home-header-left'>
                        <p class='home-header-left-top'>
                            <span>你好，</span>
                            <span>{storeUser.userInfo.nickname || ''}</span>
                        </p>
                        <p class='home-header-left-bottom'>
                            本年已提交 <span>3</span> 次请假申请
                        </p>
                    </div>
                </div>
                <div class='home-main'>
                    <GupoTabs v-model:active={active.value} line-width={20} line-height={4}>
                        {tabs.value.map(item => (
                            <GupoTab title={`${item.title}(${item.count})`} name={item.status} key={item.status}>
                                <HomeList status={item.status} />
                            </GupoTab>
                        ))}
                    </GupoTabs>
                </div>
                <BottomButton buttons={[{ text: '请假申请', onClick: () => router.push({ name: 'LeaveApply' }) }]} />
            </section>
        );
    },
    { name: 'Home' }
);
