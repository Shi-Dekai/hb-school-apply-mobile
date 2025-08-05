import { defineComponent } from 'vue';
import './style.scss';
import { type StudentMedicalCase } from '@src/views/BackSchool/server';

type PropsType = {
    item: StudentMedicalCase;
};

export default defineComponent(
    (props: PropsType) => {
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
                        <label>建议返校日期：</label>
                        <div>{props.item.suggested_return_at}</div>
                    </div>
                    <div class='homeListItems-main-row'>
                        <label>实际返校日期：</label>
                        <div>{props.item.actual_return_at}</div>
                    </div>
                </div>
            </section>
        );
    },
    { name: 'BackSchoolItem', props: ['item'] }
);
