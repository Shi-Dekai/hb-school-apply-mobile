import { computed, defineComponent, onMounted, ref } from 'vue';
import { GupoTabbar, GupoTabbarItem } from '@src/components/UI';
import { useRoute } from 'vue-router';
import { getImageUrl } from '@src/utils';
import './index.scss';

export default defineComponent({
    name: 'GlobalTabbar',
    setup() {
        const route = useRoute();
        const height = ref(0);
        const $tabbar = ref();
        const active = computed(() => route.name?.toString());
        const calculateHeight = () => (height.value = $tabbar.value.$el.offsetHeight);
        onMounted(() => {
            calculateHeight();
        });
        return () => (
            <div style={{ height: height.value + 'px' }}>
                <GupoTabbar modelValue={active.value} ref={$tabbar}>
                    {[
                        { name: 'Home', title: '首页' },
                        { name: 'StudentManage', title: '学生管理' },
                    ].map((item, index) => (
                        <GupoTabbarItem to={{ name: item.name }} name={item.name} key={index}>
                            {{
                                default: () => item.title,
                                icon: (props: { active: boolean }) => (
                                    <img
                                        alt={''}
                                        src={getImageUrl(`tabbar/${item.name[0].toLowerCase() + item.name.slice(1)}${props.active ? '_active' : ''}.svg`)}
                                    />
                                ),
                            }}
                        </GupoTabbarItem>
                    ))}
                </GupoTabbar>
            </div>
        );
    },
});
