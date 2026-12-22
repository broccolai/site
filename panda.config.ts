import { defineConfig } from '@pandacss/dev';

export default defineConfig({
    presets: ['@pandacss/preset-base', '@pandacss/preset-panda'],
    preflight: false,
    hash: true,
    jsxFramework: 'solid-v2',
    importMap: { css: '@panda/css', jsx: '@panda/jsx' },
    include: ['./src/**/*.{ts,tsx}'],
    outdir: './.panda',

    theme: {
        keyframes: {
            'lotus-levels': {
                '0%, 60%': { clipPath: 'inset(0 56% 0 0)' },
                '30%, 100%': { clipPath: 'inset(0 18% 0 0)' },
            },
            'home-bounce': {
                from: { transform: 'translateY(0)' },
                to: { transform: 'translateY(0.4rem)' },
            },
        },
        tokens: {
            colors: {
                smoke: { value: '#f5f5f5' },
                black: { value: '#1C1E20' },
                soft: { value: '#474747' },
                cyan: { value: '#B4F2E2' },
                purple: { value: '#7b1fa2' },
                accent: { value: '#f5a5a5' },
            },
        },
    },
});
