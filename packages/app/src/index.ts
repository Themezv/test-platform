import {
  switchPlatform,
  isPlatform,
  extractStaticImport,
  type PluginOptions,
} from 'swc-plugin-platform-code';

declare module 'swc-plugin-platform-code' {
  interface PlatformGroups {
    runtime: 'server' | 'client';
    device: 'desktop' | 'mobile';
  }
}

// Should compile: single group
const a = switchPlatform({ desktop: () => 1, mobile: () => 2 });

// Should compile: single group + default
const b = switchPlatform({ default: () => 'fallback', server: () => 'ssr' });

// @ts-expect-error — mixed groups
const c = switchPlatform({ desktop: () => 1, server: () => 2 });

// @ts-expect-error — unknown condition
const d = switchPlatform({ ios: () => 1 });

// isPlatform
const isServer = isPlatform('server');

export { a, b, isServer };

const options: PluginOptions = {
  conditions: ['server', 'client'],
};

const Component = switchPlatform({
  desktop: () => extractStaticImport(() => import('./Component@desktop.js')),
  mobile: () => extractStaticImport(() => import('./Component@mobile.js')),
});

Component({ name: 'John' });

export { options, Component };