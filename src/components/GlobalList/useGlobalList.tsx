import { GlobalList } from '@src/components/GlobalList';
import { ref, nextTick, defineComponent, type SetupContext } from 'vue';
import { props, emits, type ListPropsType, type EmitsTypes } from '@src/components/GlobalList/utils';

export const useGlobalList = () => {
    const $list = ref();
    return {
        initList: () => nextTick(() => $list.value.init()),
        GlobalList: defineComponent(
            <T extends any>(props: ListPropsType<T>, { attrs, slots }: SetupContext<EmitsTypes<T>>) => {
                return () => (
                    <GlobalList ref={$list} {...{ ...props, ...attrs }}>
                        {slots}
                    </GlobalList>
                );
            },
            { props, emits } as any
        ),
    };
};
