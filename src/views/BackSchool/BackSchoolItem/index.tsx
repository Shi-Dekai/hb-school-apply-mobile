import { defineComponent, ref, type SetupContext } from 'vue';
import './style.scss';
import { type StudentMedicalCase } from '@src/views/BackSchool/server';
import * as api from '@src/views/BackSchool/server';
import { showImagePreview } from 'vant';
import { IconRightOutlined } from 'gupo-icons-vue3';
import { GupoDatePicker } from '@src/components/UI';
import { usePopup } from '@src/hooks/usePopup';
import dayjs from 'dayjs';
import { closeToast, showLoadingToast, showSuccessToast } from '@src/utils/toast';

type PropsType = {
    item: StudentMedicalCase;
};

interface EmitsTypes {
    updateList: () => void;
}

export default defineComponent(
    (props: PropsType, context: SetupContext<EmitsTypes>) => {
        const { Popup: DatePopup, closePopup: closeDatePopup, showPopup: showDatePopup } = usePopup();
        const backSchoolDate = ref([dayjs().year(), dayjs().month(), dayjs().day()]);
        let caseId: number;

        return () => (
            <section class='homeListItems'>
                <div class='homeListItems-header'>
                    <div class={'homeListItems-header-left'}>
                        <div>{props.item.student.name}</div>
                        <span>{props.item.student.gender}</span>
                        <span class={'g-ml-[8px]'}>{props.item.student.age}岁</span>
                    </div>
                    <div class='homeListItems-header-right'>
                        <span class={'countDown'}>{props.item.leave_approval_order ? props.item.leave_approval_order.leave_status_str : '未请假'}</span>
                    </div>
                </div>
                <div class='homeListItems-main'>
                    <div class='homeListItems-main-row'>
                        <label>所属学校：</label>
                        <div>{props.item.school.name}</div>
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>所属班级：</label>
                        <div>
                            {props.item.grade.name}
                            {props.item.class.name}
                        </div>
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>传染病：</label>
                        <div>{props.item.disease_name}</div>
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>发病日期：</label>
                        <div>{props.item.diagnosed_at}</div>
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>复课证明：</label>
                        <div>{props.item.resumption_cert.status_definition}</div>
                        {props.item.resumption_cert.status_definition === '已开具' && (
                            <span
                                style={{ color: '#3968FE', marginLeft: '8px' }}
                                onClick={async e => {
                                    e.stopPropagation();
                                    showLoadingToast();
                                    const { data } = await api.getResumptionCertVisitUrl({ cert_file_code: props.item.resumption_cert.visit_url });
                                    closeToast();
                                    showImagePreview({ images: [data.url], closeable: true });
                                }}
                            >
                                {'查看复课证明 >>'}
                            </span>
                        )}
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>建议返校日期：</label>
                        <div>{props.item.suggested_return_at}</div>
                    </div>
                    <div
                        class='homeListItems-main-row'
                        onClick={e => {
                            e.stopPropagation();
                            caseId = props.item.id;
                            showDatePopup();
                        }}
                    >
                        <label>实际返校日期：</label>
                        <div>{props.item.actual_return_at}</div>
                        <div style={{ marginLeft: 'auto' }}>
                            <IconRightOutlined />
                        </div>
                    </div>
                </div>
                <DatePopup position='bottom'>
                    <GupoDatePicker
                        title='选择日期'
                        v-model={backSchoolDate.value}
                        onConfirm={async ({ selectedValues }) => {
                            closeDatePopup();
                            showLoadingToast();
                            await api.updateActualReturnAt({ id: caseId, actual_return_at: selectedValues?.join('-') });
                            closeToast();
                            showSuccessToast({ message: '更新成功' });
                            context.emit('updateList');
                        }}
                        onCancel={closeDatePopup}
                    />
                </DatePopup>
            </section>
        );
    },
    { name: 'BackSchoolItem', props: ['item'], emits: ['updateList'] }
);
