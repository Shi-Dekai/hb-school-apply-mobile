<script lang="tsx">
import { defineComponent } from 'vue';
import { GupoEmpty } from '@src/components/UI';
import { useRoute } from 'vue-router';

export default defineComponent(
    () => {
        const route = useRoute();
        const errorMap = {
            403: {
                image: 'error',
                description: '请退出重新登录',
            },
            404: {
                customImg: '404',
                description: '请求的页面不存在',
            },
        };
        return () => (
            <section class='authError'>
                {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    <GupoEmpty {...(errorMap[route.query.type] || {})} />
                }
            </section>
        );
    },
    {
        name: 'AuthError',
    }
);
</script>

<style lang="scss" scoped></style>
