import { GlobalList } from '@src/components/GlobalList';
import { computed, defineComponent, ref } from 'vue';
import './style.scss';
import { IconArrowDownOutlined, IconCustom, IconDownOutlined } from 'gupo-icons-vue3';
import { watch } from 'vue';
import { GupoCascader, GupoDatePicker, GupoPickerGroup, GupoSearch, GupoTab, GupoTabs } from '@src/components/UI';
import { usePopup } from '@src/hooks/usePopup';
import dayjs from 'dayjs';
import { useRoute } from 'vue-router';
import * as api from '@src/views/BackSchool/server';
import { type ClassTreeItem, type StudentMedicalCaseParams } from '@src/views/BackSchool/server';
import BackSchoolItem from '@src/views/BackSchool/BackSchoolItem';

export default defineComponent(
    () => {
        const route = useRoute();
        const $globalList = ref();
        const $globalList1 = ref();
        const { Popup: DatePopup, closePopup: closeDatePopup, showPopup: showDatePopup } = usePopup();
        const currentTab = ref('');
        const formData = ref<StudentMedicalCaseParams>({
            student_search: '',
            class_text: '选择请假状态',
            startDate: [dayjs().year(), dayjs().month(), dayjs().day()],
            endDate: [dayjs().year(), dayjs().month(), dayjs().day()],
            suspend_start_at: '',
            suspend_end_at: '',
        });
        const endMinDate = computed(
            () => new Date(Number(formData.value.startDate?.[0]), Number(formData.value.startDate?.[1]) - 1, Number(formData.value.startDate?.[2]))
        );
        const currentDataText = ref('开始时间 - 结束时间');
        const updateList = () => {
            $globalList.value?.init();
            $globalList1.value?.init();
        };

        watch(
            () => [formData.value.class_id, formData.value.suspend_start_at, formData.value.suspend_end_at],
            () => {
                updateList();
            }
        );

        return () => (
            <section class={'studentManage'}>
                <header class={'studentManage-header'}>
                    <GupoSearch v-model={formData.value.student_search} placeholder='输入学生姓名或身份证号搜索' maxlength={20} onSearch={() => updateList()} />
                    <div class='suspendClasses-top'>
                        <div class='suspendClasses-top-time' onClick={() => showDatePopup()}>
                            <IconCustom icon='timeLine' />
                            <span>{currentDataText.value}</span>
                        </div>
                    </div>
                </header>
                <GlobalList
                    ref={$globalList1}
                    request={params => api.getStudentMedicalCaseList({ status: 'allow_return', ...params, ...formData.value })}
                    paginateFieldsName={{ page: 'page', size: 'per_page' }}
                    listItem={({ item }) => <BackSchoolItem item={item} onUpdateList={() => updateList()} />}
                />
                <DatePopup position='bottom'>
                    <GupoPickerGroup
                        title='选择时间范围'
                        tabs={['开始时间', '结束时间']}
                        next-step-text='下一步'
                        onConfirm={() => {
                            formData.value.suspend_start_at = formData.value.startDate?.join('-');
                            formData.value.suspend_end_at = formData.value.endDate?.join('-');
                            currentDataText.value = `${formData.value.suspend_start_at} - ${formData.value.suspend_end_at}`;
                            closeDatePopup();
                        }}
                        onCancel={() => closeDatePopup()}
                    >
                        <GupoDatePicker v-model={formData.value.startDate} />
                        <GupoDatePicker v-model={formData.value.endDate} minDate={endMinDate.value} />
                    </GupoPickerGroup>
                </DatePopup>
            </section>
        );
    },
    { name: 'BackSchool' }
);
