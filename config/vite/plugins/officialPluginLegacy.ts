import viteLegacy from '@vitejs/plugin-legacy';

export const officialPluginLegacy = () =>
    viteLegacy({
        targets: ['Chrome 63'],
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        modernPolyfills: true,
    });
