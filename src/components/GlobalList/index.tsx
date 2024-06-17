import { defineComponent, reactive, ref, onMounted, computed, type Ref, type SetupContext } from 'vue';
import { GupoEmpty, GupoList, GupoPullRefresh } from '@src/components/UI';
import './style.scss';
import { props, emits, type ListPropsType, type EmitsTypes } from '@src/components/GlobalList/utils';
import useKeepScroll from '@src/hooks/useKeepScroll';

export const GlobalList = defineComponent(
    <T,>(props: ListPropsType<T>, context: SetupContext<EmitsTypes<T>>) => {
        const $list = ref();
        const list = ref<T[]>([]) as Ref<T[]>;
        const listOrigin = ref<T[]>([]) as Ref<T[]>;
        const status = reactive({
            empty: false,
            loading: false,
            finished: false,
            refreshing: false,
            init: false,
        });
        const paginate = reactive({
            page: 1,
            size: 14,
            total: 0,
        });
        const getList = async () => {
            const paginateFieldsName = computed(() => props.paginateFieldsName || { page: 'page', size: 'size' });
            const { data } = await props.request({
                [paginateFieldsName.value.page]: paginate.page,
                [paginateFieldsName.value.size]: props.limit || props.pageSize || paginate.size,
                ...props.requestParams,
            });
            context.emit('listGet', Array.isArray(data) ? data : data.list || data.data || []);
            if (Array.isArray(data)) {
                list.value = data;
                listOrigin.value = data;
                status.empty = data.length === 0;
                status.finished = true;
            } else {
                const listData = data.list || data.data || [];
                status.empty = listData.length === 0 && paginate.page === 1;
                if (status.init) {
                    list.value = [];
                    listOrigin.value = [];
                }
                list.value = [...list.value, ...listData].reduce((res, item) => {
                    const itemKey = props.itemKey;
                    if (itemKey) {
                        const repeatItem = res.find(v => v[itemKey] === item[itemKey]);
                        if (repeatItem) {
                            // @ts-ignore list in item
                            repeatItem.list = (repeatItem.list || [{ ...repeatItem }]).concat(item);
                            return res;
                        }
                    }
                    return res.concat(item);
                }, [] as T[]);
                listOrigin.value = [...listOrigin.value, ...listData];
                paginate.total = data.paginate?.total || data.meta?.total || data.total || 0;
            }
        };
        const init = async () => {
            paginate.page = 1;
            status.init = true;
            status.empty = false;
            status.loading = true;
            status.refreshing = true;
            await handleLoad();
            status.init = false;
            status.refreshing = false;
        };
        const handleLoad = async () => {
            status.loading = true;
            await getList();
            status.loading = false;
            if (props.limit || paginate.total <= listOrigin.value.length) {
                status.finished = true;
            } else {
                status.finished = false;
                paginate.page += 1;
            }
            context.emit('listChange', list.value, listOrigin.value);
        };
        const handleFresh = () => {
            status.refreshing = true;
            context.emit('refresh');
            init().finally(() => (status.refreshing = false));
        };

        onMounted(() => {
            useKeepScroll($list.value.$el);
        });
        context.expose({ init });
        return () => (
            <GupoPullRefresh
                class={{ globalList: true, refreshing: status.refreshing, definiteHeight: props.definiteHeight }}
                modelValue={status.refreshing}
                onUpdate:modelValue={(e: boolean) => (status.refreshing = e)}
                onRefresh={handleFresh}
                ref={$list}
            >
                {status.empty ? (
                    <GupoEmpty description={props.emptyDescription || '暂无数据'} class={'globalList-empty'} />
                ) : (
                    <GupoList
                        immediateCheck={props.immediateCheck}
                        finished={status.finished}
                        finishedText={status.finished && paginate.page === 1 ? '' : '没有更多了'}
                        loading={status.loading}
                        onUpdate:loading={(e: boolean) => (status.loading = e)}
                        onLoad={handleLoad}
                    >
                        {props.header || (context.slots.header && <div class={'globalList-header'}>{props.header || context.slots.header?.()}</div>)}
                        {props.list || context.slots.list?.() || (
                            <div class={'globalList-main'}>
                                {list.value.map((item, index) => (
                                    <div key={props.itemKey ? (item[props.itemKey] as any) : index} class={'globalList-main-item'}>
                                        {props.listItem?.({ item, ...paginate }) || context.slots.listItem?.({ item, total: paginate.total })}
                                    </div>
                                ))}
                            </div>
                        )}
                    </GupoList>
                )}
            </GupoPullRefresh>
        );
    },
    { name: 'GlobalList', props, emits } as any
);
