import { sentryVitePlugin } from '@sentry/vite-plugin';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';

export default ({ mode }) => {
    process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
    const isProduction = process.env.VITE_APP_ENV === 'PROD';
    // GitHub Pages serves this repo from a sub-path, so every asset URL needs that prefix.
    const base = process.env.VITE_APP_BASE_PATH || '/';
    const sentryToken = process.env.VITE_SENTRY_AUTH_TOKEN;

    return defineConfig({
        base,

        plugins: [
            react(),
            ...(sentryToken && sentryToken !== 'EXAMPLE'
                ? [
                      sentryVitePlugin({
                          org: 'neurosynth',
                          project: 'javascript-react',
                          authToken: sentryToken,
                          telemetry: isProduction,
                      }),
                  ]
                : []),
        ],

        resolve: {
            tsconfigPaths: true,
        },

        server: {
            host: 'localhost',
            open: true,
            port: 3000,
            proxy: {
                '/review/': {
                    target: 'http://localhost:3001',
                    ws: true,
                },
            },
        },

        test: {
            globals: true,
            setupFiles: 'src/setupTests.ts',
            environment: 'jsdom',
        },

        preview: {
            port: 3000,
            host: true,
        },

        build: {
            // Source maps are for the real deployments; the Pages demo ships without them.
            sourcemap: mode !== 'pages',
        },
    });
};
