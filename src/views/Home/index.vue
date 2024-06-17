<script lang="tsx">
import { defineComponent } from 'vue';
import GlobalTabbar from '@src/components/GlobalTabbar';
import { usePopup } from '@src/hooks/usePopup';
import { IconCustom, IconLoadingOutlined } from 'gupo-icons-vue3';

export default defineComponent(
    () => {
        const { Popup, showPopup } = usePopup();

        return () => (
            <section class='home'>
                <IconCustom icon='calendar' color='red' size='50' />
                <IconLoadingOutlined color='red' spin size='100' />
                <h1 onClick={showPopup}>首页</h1>
                <b>123</b>
                <Popup round>
                    <h1>im alert</h1>
                </Popup>
                <GlobalTabbar />
            </section>
        );
    },
    {
        name: 'Home',
    }
);
</script>

<style lang="scss" scoped></style>
