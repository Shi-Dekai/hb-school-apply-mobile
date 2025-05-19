import { GlobalList } from '@src/components/GlobalList';
import { defineComponent } from 'vue';
import * as api from '@src/views/Home/server';
import './style.scss';
import { AUDIT_STATUS, LEAVE_STATUS } from '../../dict';
import { useRouter } from 'vue-router';

type PropsTpye = {
    status?: number;
    leaveStatus?: number;
};

export default defineComponent(
    (props: PropsTpye, context) => {
        const router = useRouter();
        return () => (
            <section class='homeList'>
                <GlobalList
                    request={() => api.getLeaveRecord({ status: props.status, leave_status: props.leaveStatus })}
                    listItem={({ item }) => (
                        <section
                            class='homeListItem'
                            onClick={() => item.status === AUDIT_STATUS.FAILED && router.push({ name: 'LeaveApply', query: { id: item.id } })}
                        >
                            <div class='homeListItem-header'>
                                <div class={'homeListItem-header-left'}>
                                    <div>{item.student.name}</div>
                                    <span>{item.student.gender}</span>
                                    <span class={'g-ml-[8px]'}>{item.student.age}岁</span>
                                </div>
                                {item.status === AUDIT_STATUS.LEAVEING &&
                                    item.leave_status !==
                                        LEAVE_STATUS.FINISHED(
                                            <div class='homeListItem-header-right'>
                                                <span class={'countDown'}>{item.remaining_time_str}</span>
                                            </div>
                                        )}
                            </div>
                            <div class='homeListItem-main'>
                                <div class='homeListItem-main-row'>
                                    <label>请假时间：</label>
                                    <div>
                                        {item.leave_at.start} - {item.leave_at.end}
                                    </div>
                                </div>
                                <div class='homeListItem-main-row'>
                                    <label>请假类型：</label>
                                    <div>{item.leave_type_str}</div>
                                </div>
                                {props.leaveStatus === LEAVE_STATUS.FINISHED && (
                                    <div class='homeListItem-main-row'>
                                        <label>返校时间：</label>
                                        <div>{item.return_at_str}</div>
                                    </div>
                                )}
                                {props.status === AUDIT_STATUS.FAILED && (
                                    <div class='homeListItem-main-row'>
                                        <label>拒绝原因：</label>
                                        <div>{item.reject_reason}</div>
                                    </div>
                                )}
                            </div>
                        </section>
                    )}
                    onListChange={() => context.emit('updateCount')}
                />
            </section>
        );
    },
    { name: 'HomeList', props: ['status', 'leaveStatus'], emits: ['updateCount'] }
);
