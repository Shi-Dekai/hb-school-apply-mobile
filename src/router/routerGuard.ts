import { router } from '@src/router/index';
import { isNavigationFailure } from 'vue-router';
// import { useStoreUser } from '@src/store/modules/user';

router.beforeEach(to => {
    if (!to.meta.whiteList) {
        // 应用需要接入应用中心打开
        // useStoreUser().setAuth(to.query);
    }
});
router.afterEach((to, from, failure) => {
    if (isNavigationFailure(failure)) {
        console.error('路由错误啦', failure);
    }
});
