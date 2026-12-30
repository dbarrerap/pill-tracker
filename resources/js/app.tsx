import '../css/app.css';
import { axiosAdapter } from '@inertiajs/core';
import { createInertiaApp } from '@inertiajs/react';
import axios from 'axios';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

const appName = 'Pill Tracker';

const pages = import.meta.glob<{ default: ComponentType }>('./pages/**/*.tsx', { eager: true });

createInertiaApp({
    title: (title) => (title ? `${title} · ${appName}` : appName),
    resolve: (name) => {
        const page = pages[`./pages/${name}.tsx`];

        if (!page) {
            throw new Error(`Inertia page not found: ${name}`);
        }

        return page;
    },
    // NativePHP's Vite plugin intercepts Axios so requests use the embedded PHP runtime.
    http: axiosAdapter(axios),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#00e5ff',
    },
});
