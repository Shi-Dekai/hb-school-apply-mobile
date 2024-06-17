import { type UserConfig, type ConfigEnv, loadEnv } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import { createVitePlugins } from './config/vite/plugins';
import { isEnvTrue } from './config/utils';

const envDir = fileURLToPath(new URL('env', import.meta.url));
const srcDir = fileURLToPath(new URL('./src', import.meta.url));

// https://vitejs.dev/config/
export default (configEnv: ConfigEnv): UserConfig => {
    const viteEnv = loadEnv(configEnv.mode, envDir) as ImportMetaEnv;
    const { VITE_PORT, VITE_PUBLIC_PATH, VITE_DROP_CONSOLE, VITE_DROP_DEBUG, VITE_LISTEN_HTTPS } = viteEnv;
    return {
        base: VITE_PUBLIC_PATH,
        envDir,
        root: process.cwd(),
        plugins: createVitePlugins(configEnv, viteEnv),
        resolve: {
            alias: {
                '@src': srcDir,
            },
        },
        esbuild: {
            pure: [isEnvTrue(VITE_DROP_CONSOLE) && 'console.log', isEnvTrue(VITE_DROP_DEBUG) && 'debugger'].filter(Boolean) as string[],
            exclude: ['node_modules/gupo-icons-vue3/*'],
        },
        build: {
            target: 'es2015',
            cssTarget: 'chrome80',
            modulePreload: {
                polyfill: true,
            },
            // 关掉 brotliSize 可略微减少打包时间
            // brotliSize: false,
            chunkSizeWarningLimit: 4000,
            rollupOptions: {
                // 确保外部化处理那些你不想打包进库的依赖 https://rollupjs.org/guide/en/#big-list-of-options
                external: [],
                // 静态资源分类打包
                output: {
                    manualChunks: {
                        // 'monaco-editor': ['monaco-editor'],
                        vant: ['vant'],
                        echarts: ['echarts'],
                        'vue-vendor': ['vue', 'vue-router', 'pinia'],
                        util: ['gupo-utils', '@vueuse/core'],
                    },
                    chunkFileNames: 'js/[name]-[hash].js',
                    entryFileNames: 'js/[name]-[hash].js',
                    assetFileNames: '[ext]/[name]-[hash].[ext]',
                },
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    javascriptEnabled: true,
                    additionalData: `@import '@src/styles/theme/index.scss';`,
                },
            },
        },
        server: {
            port: parseInt(VITE_PORT),
            host: true,
            // 本地跨域代理 https://cn.vitejs.dev/config/server-options.html#server-proxy
            proxy: {},
        },
    };
};
