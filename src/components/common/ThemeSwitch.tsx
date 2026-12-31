'use client';
import React, { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import s from './ThemeSwitch.module.scss';

const DARK = 'tp-theme-dark';
const LIGHT = 'tp-theme-light';

/** The script in app/[lang]/layout.tsx sets the saved theme before the first paint; the icon follows it in CSS. */
const ThemeSwitch = ({ className = '' }: { className?: string }) => {
  const { t } = useI18n();
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.getAttribute('tp-theme') !== LIGHT), []);

  const toggle = () => {
    const theme = dark ? LIGHT : DARK;
    document.documentElement.setAttribute('tp-theme', theme);
    try { localStorage.setItem('tp_theme_scheme', theme); } catch { /* storage can be blocked */ }
    setDark(!dark);
  };

  return (
    <button type="button" role="switch" aria-checked={dark} aria-label={t.header.theme} className={`${s.switch} ${className}`} onClick={toggle}>
      <svg className={s.sun} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      </svg>
      <svg className={s.moon} width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21 13.4A9 9 0 1 1 10.6 3a7 7 0 0 0 10.4 10.4z" />
      </svg>
    </button>
  );
};

export default ThemeSwitch;
