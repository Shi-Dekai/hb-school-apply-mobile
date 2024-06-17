import { defineComponent, type ExtractPropTypes } from 'vue';
import { Empty, type EmptyProps } from 'vant';
import { getImageUrl } from '@src/utils';

type Props = Partial<EmptyProps> & { customImg?: string; imgExt?: string };

export const GupoEmpty = defineComponent(
    (props: Props, { attrs, slots }) => {
        const allProps: ExtractPropTypes<typeof Empty> = { ...props, ...attrs };
        if (props.customImg) {
            allProps.image = getImageUrl(`empty/${props.customImg}.${props.imgExt || 'svg'}`);
            allProps.class = 'customEmpty';
        }
        return () => <Empty {...allProps}>{slots}</Empty>;
    },
    { name: 'GupoEmpty', props: ['customImg', 'imgExt'] }
);
