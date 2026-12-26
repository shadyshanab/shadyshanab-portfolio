/**
 * The site in two languages. English keeps the addresses it always had (/about);
 * Arabic lives under /ar (/ar/about). The rewrite in next.config.js maps the plain
 * addresses to app/[lang] with `en`.
 */
export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeInfo: Record<Locale, { name: string; dir: 'ltr' | 'rtl'; og: string }> = {
    en: { name: 'English', dir: 'ltr', og: 'en_US' },
    ar: { name: 'العربية', dir: 'rtl', og: 'ar_EG' },
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The address of a page in one language: ('ar', '/about') → '/ar/about'. Other links pass through. */
export function localePath(locale: Locale, path: string) {
    if (!path.startsWith('/') || locale === defaultLocale) return path;
    return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** The address without its language: '/ar/about' → '/about'. */
export function barePath(path: string) {
    const [, first, ...rest] = path.split('/');
    return isLocale(first) ? `/${rest.join('/')}` : path;
}

/** Latin digits in both languages, to match the numbers in the screenshots. */
export const formatDate = (locale: Locale, date: string) =>
    new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

/** Puts values into a sentence: fill('More about {name}', { name }). */
export const fill = (text: string, values: Record<string, string | number>) =>
    text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
