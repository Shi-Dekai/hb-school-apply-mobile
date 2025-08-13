import { BottomButton } from '@src/components/BottomButton';
import { GupoCalendar, GupoCellGroup, GupoCheckbox, GupoCheckboxGroup, GupoField, GupoForm, GupoPicker, GupoUploader } from '@src/components/UI';
import { showNotify, type UploaderFileListItem } from 'vant';
import { usePopup } from '@src/hooks/usePopup';
import { computed, defineComponent, onMounted, ref } from 'vue';
import ButtonSelect from '@src/components/ButtonSelect';
import * as api from './server';
import { getLeaveOrderDetail } from './server';
import './style.scss';
import dayjs from 'dayjs';
import { showLoadingToast, showSuccessToast } from '@src/utils/toast';
import { useRoute, useRouter } from 'vue-router';

export default defineComponent(
    () => {
        const { Popup: StudentPopup, closePopup: closeStudentPopup, showPopup: showStudentPopup } = usePopup();
        const { Popup: DiseasePopup, showPopup: showDiseasePopup } = usePopup();
        const router = useRouter();
        const route = useRoute();
        const $form = ref();
        const startDateVisible = ref(false);
        const endDateVisible = ref(false);
        const studentList = ref<api.student[]>([]);
        const diseasesList = ref<api.DiagnosedDisease[]>([]);
        const symptomsList = ref<{ value: string; text: string }[]>([]);
        const fileList = ref<UploaderFileListItem[]>([]);
        const formData = ref<Partial<api.LeaveApply>>({
            leave_type: 1,
            symptoms_codes: [],
            symptoms: [],
            diagnosed_diseases_types: [],
            diagnosed_diseases: [],
            sick_leave_certs: [],
        });
        const diagnosed_diseases_names = computed(() => formData.value.diagnosed_diseases?.map(item => item.disease_name).join('、'));
        const getStudentList = async () => {
            const { data } = await api.getStudentList();
            studentList.value = data.map(item => ({
                ...item,
                base_info: item.name + ` (${item.gender_str}，${item.age}岁)-${item.school.name}-${item.grade.name}-${item.class.name}`,
            }));
        };
        const getDiseasesList = async () => {
            const { data } = await api.getDiseasesList();
            diseasesList.value = data.diseases;
        };
        const getSymptomsList = async () => {
            const { data } = await api.getSymptomsList();
            symptomsList.value = data.symptoms.map(item => ({ text: item.name, value: item.code }));
        };
        const getPatriarchPhone = async () => {
            const { data } = await api.getPatriarchPhone();
            formData.value.contact_phone = data.phone || '';
        };
        const afterRead = async (file: File) => {
            file.status = 'uploading';
            file.message = '上传中...';
            const { data } = await api.commonUpload({ file: file.content }).catch(() => {
                file.status = 'failed';
                file.message = '上传失败';
            });
            file.id = data.id;
            file.status = 'success';
            file.message = '';
            formData.value.sick_leave_certs = formData.value.sick_leave_certs?.concat(data.id);
            console.log(formData.value);
            console.log(fileList.value);
        };
        const echo = async () => {
            const { data } = await getLeaveOrderDetail({ id: Number(route.query.id) });
            formData.value = {
                student_id: data.student_id,
                student_name: data.student.name,
                leave_type: data.leave_type,
                symptoms_codes: data.symptoms.map(v => v.symptom_code),
                symptoms: data.symptoms.map(v => ({ name: v.symptom_name, code: v.symptom_code })),
                diagnosed_diseases_types: data.diagnosed_diseases.map(v => v.disease_type),
                diagnosed_diseases: data.diagnosed_diseases.map(v => ({ disease_name: v.disease_name, disease_type: v.disease_type, desc: v.desc })),
                sick_leave_certs: data.sick_leave_cert_files.map(v => v.id),
                leave_at_start: data.leave_at_start,
                leave_at_start_period: data.leave_at_start_period,
                leave_at_end: data.leave_at_end,
                leave_at_end_period: data.leave_at_end_period,
                contact_phone: data.contact_phone,
                remark: data.remark,
                leave_reason: data.leave_reason,
            };
            symptomsList.value = symptomsList.value.concat(
                data.symptoms.filter(v => v.symptom_code.includes('other_')).map(v => ({ text: v.symptom_name, value: v.symptom_code }))
            );
            fileList.value = data.sick_leave_cert_files.map(v => ({ id: v.id, path: v.storage_path, url: v.visit_url }));
        };

        const submit = async () => {
            console.log(formData.value);
            await $form.value?.validate();
            showLoadingToast();
            const { data } = await api.submitLeaveApply(formData.value);
            showSuccessToast('请假申请提交成功');
            router.back();
            console.log(data);
        };
        onMounted(() => {
            getStudentList();
            getDiseasesList();
            getSymptomsList();
            getPatriarchPhone();
            if (route.query.id) {
                echo();
            }
        });
        return () => (
            <section class={'leaveApply'}>
                <main class='leaveApply-main'>
                    <GupoForm ref={$form} colon>
                        <GupoCellGroup inset>
                            <GupoField
                                v-model={formData.value.student_name}
                                name='student_name'
                                label='请假人'
                                required
                                placeholder='请选择请假人'
                                is-link
                                readonly
                                onClick={() => showStudentPopup()}
                                rules={[{ required: true, message: '请选择请假人' }]}
                            />
                            <GupoField
                                name='leave_type'
                                label='请假类型'
                                required
                                placeholder='请选择请假类型'
                                readonly
                                rules={[{ message: '请选择请假类型', validator: () => !!formData.value.leave_type }]}
                            >
                                {{
                                    input: () => (
                                        <ButtonSelect
                                            modelValue={formData.value.leave_type}
                                            onUpdate:modelValue={(e: number) => {
                                                formData.value.leave_type = e;
                                                if (formData.value.leave_type === 1) {
                                                    formData.value.leave_reason = undefined;
                                                } else {
                                                    formData.value.symptoms_codes = [];
                                                    formData.value.symptoms = [];
                                                    formData.value.diagnosed_diseases_types = [];
                                                    formData.value.diagnosed_diseases = [];
                                                    formData.value.sick_leave_certs = [];
                                                    fileList.value = [];
                                                }
                                            }}
                                            options={[
                                                { text: '病假', value: 1 },
                                                { text: '事假', value: 2 },
                                            ]}
                                        />
                                    ),
                                }}
                            </GupoField>
                            {formData.value.leave_type === 1 && (
                                <>
                                    <GupoField
                                        name='symptoms_codes'
                                        label='当事人出现的症状表现'
                                        required
                                        placeholder='请选择症状表现'
                                        readonly
                                        rules={[{ message: '请选择症状表现', validator: () => !!formData.value.symptoms_codes?.length }]}
                                        labelWidth={'12em'}
                                        class={'g-flex-col'}
                                    >
                                        {{
                                            input: () => (
                                                <ButtonSelect
                                                    modelValue={formData.value.symptoms_codes}
                                                    multiple={true}
                                                    onUpdate:modelValue={({
                                                        values,
                                                        options,
                                                    }: {
                                                        values: string[];
                                                        options: { text: string; value: string }[];
                                                    }) => {
                                                        formData.value.symptoms_codes = values;
                                                        formData.value.symptoms = options.map(item => ({ name: item.text, code: item.value }));
                                                    }}
                                                    options={symptomsList.value}
                                                    addOption={true}
                                                    onAdd={(option: { text: string; value: string }) => symptomsList.value.push(option)}
                                                    class={'g-mt-[8px]'}
                                                />
                                            ),
                                        }}
                                    </GupoField>
                                    <GupoField
                                        modelValue={diagnosed_diseases_names.value}
                                        name='diagnosed_diseases_names'
                                        label='医院确诊疾病(如有)'
                                        labelWidth={'10em'}
                                        placeholder='请选择医院确诊疾病'
                                        is-link
                                        readonly
                                        autosize
                                        type='textarea'
                                        rows='1'
                                        onClick={() => showDiseasePopup()}
                                    />
                                </>
                            )}
                            <GupoField
                                v-model={formData.value.leave_at_start}
                                name='leave_at_start'
                                label='请假开始日期'
                                labelWidth={'7em'}
                                required
                                placeholder='请选择请假开始日期'
                                is-link
                                readonly
                                onClick={() => (startDateVisible.value = true)}
                                rules={[{ required: true, message: '请选择请假开始日期' }]}
                            />
                            <GupoField
                                name='leave_at_start_period'
                                label='请假开始时间'
                                labelWidth={'7em'}
                                required
                                readonly
                                rules={[{ message: '请选择请假开始时间', validator: () => !!formData.value.leave_at_start_period }]}
                            >
                                {{
                                    input: () => (
                                        <ButtonSelect
                                            modelValue={formData.value.leave_at_start_period}
                                            onUpdate:modelValue={(e: number) => {
                                                formData.value.leave_at_start_period = e;
                                                formData.value.leave_at_end_period = undefined;
                                            }}
                                            options={[
                                                { text: '上午', value: 1 },
                                                { text: '下午', value: 2 },
                                            ]}
                                        />
                                    ),
                                }}
                            </GupoField>
                            <GupoField
                                v-model={formData.value.leave_at_end}
                                name='leave_at_end'
                                label='请假结束日期'
                                labelWidth={'7em'}
                                required
                                placeholder='请选择请假结束日期'
                                is-link
                                readonly
                                onClick={() => {
                                    if (!(formData.value.leave_at_start && formData.value.leave_at_start_period))
                                        return showNotify({ type: 'warning', message: '请先选择开始日期及时间' });
                                    endDateVisible.value = true;
                                }}
                                rules={[{ required: true, message: '请选择请假结束日期' }]}
                            />
                            <GupoField
                                name='leave_at_end_period'
                                label='请假结束时间'
                                labelWidth={'7em'}
                                required
                                readonly
                                rules={[{ message: '请选择请假结束时间', validator: () => !!formData.value.leave_at_end_period }]}
                            >
                                {{
                                    input: () => (
                                        <ButtonSelect
                                            modelValue={formData.value.leave_at_end_period}
                                            onUpdate:modelValue={(e: number) => {
                                                if (!(formData.value.leave_at_start && formData.value.leave_at_start_period))
                                                    return showNotify({ type: 'warning', message: '请先选择开始日期及时间' });
                                                if (
                                                    e === 1 &&
                                                    formData.value.leave_at_start_period === 2 &&
                                                    formData.value.leave_at_start === formData.value.leave_at_end
                                                )
                                                    return showNotify({ type: 'warning', message: '结束时间不能早于开始时间' });
                                                formData.value.leave_at_end_period = e;
                                            }}
                                            options={[
                                                { text: '上午', value: 1 },
                                                { text: '下午', value: 2 },
                                            ]}
                                        />
                                    ),
                                }}
                            </GupoField>
                            {formData.value.leave_type === 1 && (
                                <GupoField name='sick_leave_certs' label='病假证明'>
                                    {{
                                        input: () => (
                                            <div>
                                                {/*<p class={'g-text-[#ddd]'}>非必传，可待医院开具后补充</p>*/}
                                                <GupoUploader
                                                    v-model:modelValue={fileList.value}
                                                    after-read={(file: File) => afterRead(file)}
                                                    onDelete={(file, detail) => {
                                                        fileList.value = fileList.value.filter(v => v.id !== file.id);
                                                        formData.value.sick_leave_certs = formData.value.sick_leave_certs?.filter(v => v !== file.id) || [];
                                                    }}
                                                />
                                            </div>
                                        ),
                                    }}
                                </GupoField>
                            )}
                            {formData.value.leave_type === 2 && (
                                <GupoField
                                    v-model={formData.value.leave_reason}
                                    name='leave_reason'
                                    label='事假原因'
                                    required
                                    placeholder='请描述请假原因'
                                    type='textarea'
                                    rows='4'
                                    autosize
                                    maxlength='100'
                                    show-word-limit
                                    rules={[{ required: true, message: '请描述请假原因' }]}
                                />
                            )}
                            <GupoField
                                v-model={formData.value.contact_phone}
                                name='contact_phone'
                                label='家长联系方式'
                                labelWidth={'7em'}
                                required
                                placeholder='请输入家长联系方式'
                                rules={[{ required: true, message: '请输入家长联系方式' }]}
                            />
                            <GupoField
                                v-model={formData.value.remark}
                                name='remark'
                                label='备注'
                                placeholder='请输入备注'
                                type='textarea'
                                rows='4'
                                autosize
                                maxlength='200'
                                show-word-limit
                            />
                        </GupoCellGroup>
                    </GupoForm>
                </main>
                <BottomButton buttons={[{ text: '立即申请', onClick: () => submit() }]} />
                <StudentPopup position='bottom'>
                    <GupoPicker
                        columns-field-names={{ text: 'base_info', value: 'id' }}
                        columns={studentList.value}
                        onConfirm={({ selectedOptions }) => {
                            formData.value.student_id = selectedOptions[0]?.id;
                            formData.value.student_name = selectedOptions[0]?.base_info;
                            closeStudentPopup();
                        }}
                        onCancel={() => closeStudentPopup()}
                    />
                    <p class={'g-text-center g-color-[#878791] g-pb-[20px]'}>提示：仅展示萧山区学生信息</p>
                </StudentPopup>
                <DiseasePopup position='bottom' closeable class={'g-h-[70%] g-overflow-hidden'}>
                    <GupoCheckboxGroup
                        v-model={formData.value.diagnosed_diseases_types}
                        shape='square'
                        class={'g-h-[100%] g-pt-[40px] g-pb-[20px] g-overflow-hidden'}
                        onChange={(ids: number[]) => {
                            formData.value.diagnosed_diseases = diseasesList.value.filter((v: api.DiagnosedDisease) =>
                                formData.value.diagnosed_diseases_types?.includes(v.disease_type)
                            );
                        }}
                    >
                        <div class={'g-h-[100%] g-overflow-auto g-px-[28px] diseasesList'}>
                            {diseasesList.value.map(item => (
                                <GupoCheckbox name={item.disease_type} key={item.disease_type} class={'g-mb-[16px]'}>
                                    {item.disease_name}
                                    {item.desc && <p class={'g-mt-[4px] g-color-[#666]'}>备注: {item.desc}</p>}
                                </GupoCheckbox>
                            ))}
                        </div>
                    </GupoCheckboxGroup>
                </DiseasePopup>
                <GupoCalendar
                    v-model:show={startDateVisible.value}
                    min-date={new Date(dayjs().subtract(3, 'year').format('YYYY-MM-DD'))}
                    max-date={new Date(dayjs().add(3, 'month').format('YYYY-MM-DD'))}
                    show-confirm={false}
                    onConfirm={date => {
                        startDateVisible.value = false;
                        formData.value.leave_at_start = dayjs(date).format('YYYY-MM-DD');
                        formData.value.leave_at_end = undefined;
                        formData.value.leave_at_end_period = undefined;
                    }}
                />
                <GupoCalendar
                    v-model:show={endDateVisible.value}
                    min-date={new Date(dayjs(formData.value.leave_at_start).format('YYYY-MM-DD'))}
                    max-date={new Date(dayjs().add(3, 'month').format('YYYY-MM-DD'))}
                    show-confirm={false}
                    onConfirm={date => {
                        endDateVisible.value = false;
                        formData.value.leave_at_end = dayjs(date).format('YYYY-MM-DD');
                    }}
                />
            </section>
        );
    },
    { name: 'LeaveApply' }
);
