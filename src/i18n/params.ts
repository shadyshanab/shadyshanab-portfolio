import { notFound } from 'next/navigation';
import { isLocale, locales } from './config';

/** The params of a page under app/[lang], with the language checked. */
export async function readParams<T extends { lang: string }>(params: Promise<T>) {
    const { lang, ...rest } = await params;
    if (!isLocale(lang)) notFound();
    return { locale: lang, ...rest };
}

/** Static params in every language, for routes that don't get `lang` from the layout: the share images. */
export const inEveryLanguage = <T extends object>(items: T[]) =>
    locales.flatMap((lang) => items.map((item) => ({ lang, ...item })));

/** What every page under app/[lang] receives. */
export type LangProps = { params: Promise<{ lang: string }> };
