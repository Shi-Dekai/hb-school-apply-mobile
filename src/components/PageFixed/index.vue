<script lang="tsx">
import { defineComponent, onMounted, onUnmounted, ref } from 'vue';

export default defineComponent(
    (props: { position?: 'bottom' | 'top' }, { slots }) => {
        const height = ref('0px');
        const content = ref();
        let observer: MutationObserver;
        const updateHeight = () => (height.value = content.value.offsetHeight + 'px');
        const setHeightObserver = () => {
            const config = { attributes: true, childList: true, subtree: true };
            // 创建一个观察器实例并传入回调函数
            observer = new MutationObserver(() => {
                updateHeight();
            });
            // 以上述配置开始观察目标节点
            observer.observe(content.value, config);
        };
        const removeHeightObserver = () => observer?.disconnect();
        onMounted(() => {
            updateHeight();
            setHeightObserver();
        });
        onUnmounted(() => {
            removeHeightObserver();
        });
        return () => (
            <div class='pageFixed' style={{ height: height.value, paddingBottom: props.position === 'bottom' ? 'env(safe-area-inset-bottom)' : 'auto' }}>
                <div class='pageFixed-main' ref={content} style={{ [props.position || 'bottom']: 0 }}>
                    {slots.default?.()}
                </div>
            </div>
        );
    },
    { name: 'PageFixed', props: ['position'] }
);
</script>

<style scoped lang="scss">
.pageFixed {
    &-main {
        position: fixed;
        left: 0;
        z-index: 1;
        width: 100%;
        background-color: #fff;
        box-shadow: 0 0 10px rgba(146, 146, 146, 0.16);
    }
}
</style>
