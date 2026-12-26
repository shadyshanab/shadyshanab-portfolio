'use client';
import React, { createContext, useContext } from 'react';
import type { Dictionary } from './dictionaries';
import type { Locale } from './config';

interface I18n {
    locale: Locale;
    t: Dictionary;
    /** For the links to the service pages. */
    services: { slug: string; name: string }[];
}

const I18nContext = createContext<I18n | null>(null);

/** Set once in the root layout, so the browser only downloads the language it shows. */
const I18nProvider = ({ children, ...value }: I18n & { children: React.ReactNode }) => (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
);

/** For client components. Server components call getDictionary(locale). */
export function useI18n() {
    const value = useContext(I18nContext);
    if (!value) throw new Error('useI18n must be used inside I18nProvider');
    return value;
}

export default I18nProvider;
