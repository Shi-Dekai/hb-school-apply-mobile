import { defineComponent, ref } from 'vue';
import { GupoCellGroup, GupoDialog, GupoField, GupoForm } from '@src/components/UI';

export const useAddSymptom = (onAdd: (option: { text: string; value: number | string }) => void) => {
    const visible = ref(false);
    const $form = ref();
    const symptom = ref('');
    const showAddSymptom = () => {
        symptom.value = '';
        $form.value?.resetValidation();
        visible.value = true;
    };
    const submit = async (action: string) => {
        if (action === 'cancel') return true;
        return await $form.value
            ?.validate()
            .then(() => {
                onAdd({ text: symptom.value, value: `other_${symptom.value}` });
                return true;
            })
            .catch(() => false);
    };

    const AddSymptom = defineComponent(
        () => {
            return () => (
                <GupoDialog v-model:show={visible.value} title={'请输入症状表现'} show-cancel-button={true} before-close={(action: string) => submit(action)}>
                    <GupoForm ref={$form}>
                        <GupoCellGroup inset>
                            <GupoField
                                v-model={symptom.value}
                                name={'symptom'}
                                rows={2}
                                autosize
                                type='textarea'
                                placeholder={`请输入症状表现`}
                                show-word-limit
                                maxlength={10}
                                style={{ padding: '6px', margin: '8px 0', height: 150, border: '1px solid #ddd', borderRadius: '6px' }}
                                rules={[{ required: true, message: '请输入症状表现' }]}
                            />
                        </GupoCellGroup>
                    </GupoForm>
                </GupoDialog>
            );
        },
        { name: 'AddSymptom' }
    );
    return { showAddSymptom, AddSymptom };
};
