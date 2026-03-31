// Augmentable interface — consumers extend via declaration merging
export interface PlatformGroups {}

type GroupName = keyof PlatformGroups;
type Condition = PlatformGroups[GroupName];

/**
 * Map must use conditions from exactly one group (+ optional `default`).
 * Other groups' conditions are forbidden via `never` so mixing is a type error.
 * (`PlatformGroups[G] | 'default'` is inlined to avoid `Foo<G>` jsx-parse ambiguity in `.ts`.)
 */
export type SingleGroupMap<T> = {
  [G in GroupName]: {
    [K in PlatformGroups[G] | 'default']?: () => T;
  } & {
    [K in Exclude<Condition, PlatformGroups[G] | 'default'>]?: never;
  };
}[GroupName];

/**
 * Lazy `import()` for SWC: the plugin may rewrite this to a static import of the resolved module.
 * `T` is inferred as the default export type (`typeof import("...")["default"]`).
 */
export function extractStaticImport<T>(
  _importFn: () => Promise<{ default: T }>,
): T {
  throw new Error('swc-plugin-platform-code: extractStaticImport must be transformed by SWC');
}

/** Runtime stubs — replaced by SWC; signatures are the public API. */
export function switchPlatform<T>(_map: SingleGroupMap<T>): T {
  throw new Error('swc-plugin-platform-code: switchPlatform must be transformed by SWC');
}
/** Runtime stub — replaced by SWC; signature is the public API. */
export function isPlatform(_condition: Condition): boolean {
  throw new Error('swc-plugin-platform-code: isPlatform must be transformed by SWC');
}

export interface PluginOptions {
  conditions: Condition[];
}
