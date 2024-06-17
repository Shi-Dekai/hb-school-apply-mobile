import type { ConfigEnv, Plugin } from 'vite';
import { officialPluginVue } from './officialPluginVue';
import { officialPluginVueJsx } from './officialPluginVueJsx';
import { officialPluginLegacy } from './officialPluginLegacy';
import { communityPluginEnvTypes } from './communityPluginEnvTypes';
import { unoCSSPluginUnoCSS } from './unoCSSPluginUnoCSS';
import { unpluginPluginAutoImport } from './unpluginPluginAutoImport';
import { rollupPluginVisualizer } from './rollupPluginVisualizer';
import { communityPluginCompression2 } from './communityPluginCompression2';
import { communityPluginCertificate } from './communityPluginCertificate';
import { isEnvTrue } from '../../utils';
import { officialPluginInspect } from './officialPluginInspect';

export const createVitePlugins = ({ mode, command }: ConfigEnv, viteEnv: ImportMetaEnv) => {
    const isBuild = command === 'build';
    const { VITE_LEGACY, VITE_LISTEN_HTTPS, VITE_UNPLUGINS_IMPORTS } = viteEnv;
    const lifecycle = process.env.npm_lifecycle_event;
    // https://github.com/vitejs/awesome-vite#plugins
    // vite-plugin-pages // 自动根据目录生成路由
    const plugins = [officialPluginVue(), officialPluginVueJsx(), communityPluginEnvTypes(), unoCSSPluginUnoCSS(), officialPluginInspect()];

    if (VITE_UNPLUGINS_IMPORTS) plugins.push(unpluginPluginAutoImport(viteEnv));

    if (isEnvTrue(VITE_LISTEN_HTTPS)) plugins.push(communityPluginCertificate());

    if (isEnvTrue(VITE_LEGACY)) plugins.push(officialPluginLegacy());

    if (lifecycle === 'report') {
        plugins.push(rollupPluginVisualizer());
    }

    if (isBuild) {
        plugins.push(...communityPluginCompression2(viteEnv));
    }
    return plugins;
};
