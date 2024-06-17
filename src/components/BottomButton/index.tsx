import { computed, defineComponent, type ExtractPublicPropTypes } from 'vue';
import { GupoButton, type GupoButtonProps } from '@src/components/UI';
import PageFixed from '@src/components/PageFixed/index.vue';
import './styles.scss';

export const BottomButton = defineComponent(
    (props: { buttons: (ExtractPublicPropTypes<GupoButtonProps> & { onClick?: (...args: any[]) => any })[] }) => {
        const displayButtons = computed(() => props.buttons.filter(v => ('show' in v ? v.show : true)));
        return () => (
            <PageFixed class={'bottomButton'}>
                {displayButtons.value.map((item, index) => (
                    <GupoButton
                        key={item.text}
                        type={'primary'}
                        plain={displayButtons.value.length !== 1 && index === 0}
                        block
                        onClick={item.onClick}
                        {...item}
                    />
                ))}
            </PageFixed>
        );
    },
    { name: 'BottomButton', props: ['buttons'] }
);
