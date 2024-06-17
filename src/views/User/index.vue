<script lang="tsx">
import { defineComponent } from 'vue';
import GlobalTabbar from '@src/components/GlobalTabbar';

export default defineComponent(
    () => {
        return () => (
            <section class='user'>
                <h1>User</h1>
                <GlobalTabbar />
            </section>
        );
    },
    {
        name: 'User',
    }
);
</script>

<style lang="scss" scoped></style>
