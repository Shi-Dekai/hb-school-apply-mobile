import { createApp } from 'vue';
import App from './App.vue';
import { router } from '@src/router';
import '@src/router/routerGuard';
import { store } from '@src/store';
import 'vant/lib/index.css';
import '@src/styles/global.scss';
import 'virtual:uno.css';
// 调试工具
import '@src/plugins/eruda';

export const app = createApp(App);

app.use(router).use(store).mount('#app');
