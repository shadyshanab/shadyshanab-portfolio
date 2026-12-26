'use client';
import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';

const Breadcrumb = () => {
  const { t: { notFound: t } } = useI18n();
  return (
    <>
      <div className="blog-standard__area pt-200 black-bg-3">
        <div className="container">
          <div className="row">
            <div className="blog-list__title-box">
              <span className="blog-list__subtitle tp-char-animation">{t.subtitle}</span>
              <h1 className="blog-list__title tp-char-animation">{t.title}</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Breadcrumb;