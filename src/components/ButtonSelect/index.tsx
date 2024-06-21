import { defineComponent } from 'vue';
import './style.scss';
import { IconCustom } from 'gupo-icons-vue3';

type PropsType = {
    modelValue?: (string | number) | (string | number)[];
    options: { text: string; value: number | string }[];
    multiple?: boolean;
};

export default defineComponent(
    (props: PropsType, context) => {
        return () => (
            <section class={'buttonSelect'}>
                {props.options.map(item =>
                    props.multiple && Array.isArray(props.modelValue) ? (
                        <div
                            key={item.value}
                            class={{ 'buttonSelect-item': true, multipleActive: props.modelValue.includes(item.value) }}
                            onClick={() => {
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
                            onClick={() => context.emit('update:modelValue', item.value)}
                        >
                            {item.text}
                        </div>
                    )
                )}
            </section>
        );
    },
    { name: 'ButtonSelect', props: ['modelValue', 'multiple', 'options'], emits: ['update:modelValue'] }
);
