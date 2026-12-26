import type { Locale } from './config';
import ar from './ar';
import en from './en';
import { sameShape } from './sameShape';

/** The shape of the English texts; Arabic must have every one of them. */
export type Dictionary = typeof en;

sameShape({ ...en, site: { ...en.site, alternateName: [] } }, { ...ar, site: { ...ar.site, alternateName: [] } }, 'ar');

const dictionaries: Record<Locale, Dictionary> = { en, ar };

/** For server components. Client components call useI18n(). */
export const getDictionary = (locale: Locale) => dictionaries[locale];
