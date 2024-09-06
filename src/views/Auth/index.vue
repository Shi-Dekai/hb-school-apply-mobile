<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { getParams } from 'gupo-utils';
import { authLogin } from '@src/api/modules/auth';
import { useStoreUser } from '@src/store/modules/user';
import { loginByStudent } from '@src/views/BindAccount/server';

const router = useRouter();
const route = useRoute();
const storeUser = useStoreUser();

const clearSearchParamCode = () => {
    let url = new URL(window.location.href);
    let searchParams = new URLSearchParams(url.search);
    searchParams.delete('code');
    url.search = searchParams.toString();
    window.location.href = url.toString();
};

const init = async () => {
    const code = getParams('code');
    if (code) {
        const { data } = await authLogin({ code });
        storeUser.setToken(data.token);
        storeUser.setUserInfo(data.userinfo);
        clearSearchParamCode();
    }
    router.replace({ path: '/' });
};
// init();

const judgeStudentInfo = async () => {
    console.log('storeUser.studentInfo', storeUser.studentInfo);
    if (!storeUser.studentInfo) {
        // 未登录过
        router.replace({ name: 'BindAccount' });
    } else {
        try {
            // 获取已填写的信息
            const { data } = await loginByStudent(storeUser.studentInfo);
            console.log('重新获取token', data);
            storeUser.setToken(data.token);
            router.replace({ name: 'Home' });
        } catch (error) {
            router.replace({ name: 'BindAccount' });
        }
    }
};
judgeStudentInfo();
defineOptions({
    name: 'Auth',
});
</script>
<template>
    <div class="auth">loading...</div>
</template>

<style lang="scss" scoped></style>
