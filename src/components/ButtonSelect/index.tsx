import { defineComponent } from 'vue';
import './style.scss';
import { IconCustom } from 'gupo-icons-vue3';
import { useAddSymptom } from '@src/components/AddSymptom';

type PropsType = {
    modelValue?: (string | number) | (string | number)[];
    options: { text: string; value: number | string }[];
    multiple?: boolean;
    readonly?: boolean;
    addOption?: boolean;
};

export default defineComponent(
    (props: PropsType, context) => {
        const { showAddSymptom, AddSymptom } = useAddSymptom(option => context.emit('add', option));
        return () => (
            <section class={'buttonSelect'}>
                {props.options.map((item, index) => (
                    <>
                        {props.multiple && Array.isArray(props.modelValue) ? (
                            <div
                                key={item.value}
                                class={{ 'buttonSelect-item': true, multipleActive: props.modelValue.includes(item.value) }}
                                onClick={() => {
                                    if (props.readonly) return;
                                    if (Array.isArray(props.modelValue)) {
                                        const values = props.modelValue.includes(item.value)
                                            ? props.modelValue.filter(v => v !== item.value)
                                            : props.modelValue.concat(item.value);
                                        context.emit('update:modelValue', {
                                            values,
                                            options: props.options.filter(option => values.includes(option.value)),
                                            option: props.options.find(option => option.value === item.value),
                                        });
                                    }
                                }}
                            >
                                {props.modelValue.includes(item.value) && <IconCustom icon='checked' class={'buttonSelect-item-checked'} />}
                                {item.text}
                            </div>
                        ) : (
                            <div
                                key={item.value}
                                class={{ 'buttonSelect-item': true, active: props.modelValue === item.value }}
                                onClick={() => {
                                    if (props.readonly) return;
                                    context.emit('update:modelValue', item.value);
                                }}
                            >
                                {item.text}
                            </div>
                        )}
                        {props.addOption && !props.readonly && index === props.options.length - 1 && (
                            <div class={'buttonSelect-item'} onClick={() => showAddSymptom()}>
                                {' '}
                                + 新增
                            </div>
                        )}
                    </>
                ))}
                <AddSymptom />
            </section>
        );
    },
    { name: 'ButtonSelect', props: ['modelValue', 'multiple', 'options', 'readonly', 'addOption'], emits: ['update:modelValue', 'add'] }
);
