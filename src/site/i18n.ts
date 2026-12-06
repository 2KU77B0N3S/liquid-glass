// Locales and URLs. English lives at the root (/docs/…), Turkish under /tr (/tr/docs/…).
// Plain TS (no React): also imported by vite.config.ts to list the pages to prerender.
export const SITE_ORIGIN = 'https://liquidglass.onemorethink.dev'
export const REPO_URL = 'https://github.com/bilalgursen/liquid-glass'

/** This fork: agents copy and install from here, not from a live third-party registry. */
export const SOURCE_REPO = 'https://github.com/2KU77B0N3S/liquid-glass'
/** Component sources at this commit (the kit files; this change does not edit them). */
export const SOURCE_REF = 'e02835cd98ed050471b017bdecff44c73a7ee37b'
/** Pinned shadcn CLI. Never `@latest` in install commands the skill or docs emit. */
export const SHADCN_VERSION = '4.24.1'
export const SKILL_REGISTRY = 'skills/liquid-glass/registry'
const SOURCE_RAW = 'https://raw.githubusercontent.com/2KU77B0N3S/liquid-glass'
/** Pinned tree of the kit files agents may copy. */
export const SOURCE_COMPONENTS = `${SOURCE_REPO}/tree/${SOURCE_REF}/src/components/liquid-glass`

export const LOCALES = ['en', 'tr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
/** localStorage key of an explicit language choice. */
export const LOCALE_KEY = 'liquid-glass-locale'
/** localStorage key of an explicit theme choice. */
export const THEME_KEY = 'liquid-glass-theme'
/** sessionStorage key: the landing entrance has played this session. */
export const ENTERED_KEY = 'liquid-glass-entered'

/** localStorage key of the chosen package manager (install commands). */
export const PM_KEY = 'liquid-glass-pm'

export const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const
export type PackageManager = (typeof PACKAGE_MANAGERS)[number]

const RUNNERS: Record<PackageManager, string> = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' }

/** Raw GitHub URL of a vendored registry item on this fork. */
export const registryItemUrl = (item: string, ref: string = 'main') => `${SOURCE_RAW}/${ref}/${SKILL_REGISTRY}/${item}.json`

/** The shadcn CLI command that installs one registry item (pinned CLI + this fork). */
export const installCommand = (item: string, pm: PackageManager = 'npm') => `${RUNNERS[pm]} shadcn@${SHADCN_VERSION} add ${registryItemUrl(item)}`

/** A localized string. */
export type L = { en: string; tr: string }

/** `{-$locale}` param → locale; anything other than "tr" is not a locale. */
export function localeFromParam(param: string | undefined): Locale | null {
  if (param === undefined) return 'en'
  if (param === 'tr') return 'tr'
  return null
}

export function localeParam(locale: Locale): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale
}

/** ('/docs/button', 'tr') → '/tr/docs/button'. */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path === '/' ? '' : path
  return locale === DEFAULT_LOCALE ? clean || '/' : `/${locale}${clean}`
}

/** og:url and og:locale of one locale-less path; the rest of the share card is set once in __root. */
export function shareMeta(path: string, locale: Locale) {
  return [
    { property: 'og:url', content: SITE_ORIGIN + localizedPath(path, locale) },
    { property: 'og:locale', content: locale === 'tr' ? 'tr_TR' : 'en_US' },
  ]
}

/** canonical + hreflang alternates for one locale-less path. */
export function alternateLinks(path: string, locale: Locale) {
  return [
    { rel: 'canonical', href: SITE_ORIGIN + localizedPath(path, locale) },
    ...LOCALES.map((l) => ({ rel: 'alternate', hrefLang: l, href: SITE_ORIGIN + localizedPath(path, l) })),
    { rel: 'alternate', hrefLang: 'x-default', href: SITE_ORIGIN + localizedPath(path, DEFAULT_LOCALE) },
  ]
}
