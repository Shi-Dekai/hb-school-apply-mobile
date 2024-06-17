/**  @description:记录滚动条位置
 *
 * @param { el } 滚动元素dom，类型：数组对象，对象
 *
 *  **/

import { onBeforeRouteLeave } from 'vue-router';
import { onActivated, ref } from 'vue';
export default (el = []) => {
    const scrollTop = ref<{ key: string; value: number }[]>([]);
    const elArr = ref<{ key: string; el: HTMLElement }[]>([]);

    [].concat(el).forEach((el, index) => {
        elArr.value.push({
            key: `key_${index}`,
            el: el,
        });
        scrollTop.value.push({
            key: `key_${index}`,
            value: 0,
        });
    });
    onActivated(() => {
        elArr.value.forEach(item => {
            item.el.scrollTop = scrollTop.value.find(v => v.key === item.key)?.value || 0;
        });
    });

    onBeforeRouteLeave((to, from, next) => {
        elArr.value.forEach(v => {
            scrollTop.value.forEach(v2 => {
                if (v2.key === v.key) {
                    v2.value = v.el.scrollTop;
                }
            });
        });
        next();
    });
};
