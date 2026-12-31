'use client';
import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { saveConsent } from '@/lib/analytics';
import { useConsent } from './useConsent';
import s from './Consent.module.scss';

/** On the privacy page: shows the visitor's choice and lets them change it. */
const ConsentChoice = () => {
  const { t: { consent: t } } = useI18n();
  const consent = useConsent();
  const status = consent === 'granted' ? t.isOn : consent === 'denied' ? t.isOff : t.notChosen;

  return (
    <>
      <p role="status">{status}</p>
      <div className={s.buttons}>
        <button type="button" onClick={() => saveConsent('granted')} aria-pressed={consent === 'granted'}>{t.accept}</button>
        <button type="button" onClick={() => saveConsent('denied')} aria-pressed={consent === 'denied'}>{t.decline}</button>
      </div>
    </>
  );
};

export default ConsentChoice;
