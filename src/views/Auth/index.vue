<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { getParams } from 'gupo-utils';
import { authLogin } from '@src/api/modules/auth';
import { useStoreUser } from '@src/store/modules/user';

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
init();
defineOptions({
    name: 'Auth',
});
</script>
<template>
    <div class="auth">loading...</div>
</template>

<style lang="scss" scoped></style>
