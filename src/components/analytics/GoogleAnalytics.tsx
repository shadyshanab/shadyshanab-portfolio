'use client';
import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import { site } from '@/config/site';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import { checkRegion, isLiveSite, rememberLanding, saveConsent, setAnalyticsEnabled, startAnalytics } from '@/lib/analytics';
import { useConsent } from './useConsent';
import s from './Consent.module.scss';

/** Asks once where consent is needed, and loads Google Analytics unless the answer is no. */
const GoogleAnalytics = () => {
  const { t: { consent: t } } = useI18n();
  const consent = useConsent();
  const [load, setLoad] = useState(false);

  useEffect(() => {
    rememberLanding();
    checkRegion();
  }, []);
  useEffect(() => {
    if (consent === 'unknown') return;
    setAnalyticsEnabled(consent === 'granted');
    if (consent !== 'granted' || !isLiveSite()) return;
    startAnalytics();
    setLoad(true);
  }, [consent]);

  return (
    <>
      {load && <Script id="google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${site.googleAnalytics}`} />}
      {consent === null && (
        <section className={s.banner} aria-label={t.label}>
          <p>{t.text} <Link href="/privacy">{t.more}</Link></p>
          <div className={s.buttons}>
            <button type="button" onClick={() => saveConsent('granted')}>{t.accept}</button>
            <button type="button" onClick={() => saveConsent('denied')}>{t.decline}</button>
          </div>
        </section>
      )}
    </>
  );
};

export default GoogleAnalytics;
