'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import { barePath, localePath, locales } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * The same page in the other language. A plain link on purpose: the direction, the fonts
 * and the text animations all change, so the page has to load again.
 */
const LanguageSwitch = () => {
  const { locale, t } = useI18n();
  const path = barePath(usePathname());
  const other = locales.find((item) => item !== locale)!;
  return (
    <a className="tp-header-lang" href={localePath(other, path)} hrefLang={other} lang={other} aria-label={t.header.switchLabel}>
      {t.header.switchTo}
    </a>
  );
};

export default LanguageSwitch;
