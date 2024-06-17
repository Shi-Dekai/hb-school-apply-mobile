<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

router.replace({ path: '/', query: route.query });

defineOptions({
    name: 'Auth',
});
</script>
<template>
    <div class="auth">loading...</div>
</template>

<style lang="scss" scoped></style>
