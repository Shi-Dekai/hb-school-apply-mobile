import { GlobalList } from '@src/components/GlobalList';
import { defineComponent } from 'vue';
import './style.scss';
import * as api from '@src/views/BackSchool/server';
import BackSchoolItem from '@src/views/BackSchool/BackSchoolItem';

export default defineComponent(
    () => {
        return () => (
            <section class={'studentManage'}>
                <GlobalList
                    request={params => api.getStudentMedicalCaseList({ status: 'allow_return', ...params })}
                    paginateFieldsName={{ page: 'page', size: 'per_page' }}
                    listItem={({ item }) => <BackSchoolItem item={item} />}
                />
            </section>
        );
    },
    { name: 'BackSchool' }
);
