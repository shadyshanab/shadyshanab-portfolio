'use client';
import React from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import Breadcrumb from './Breadcrumb';
import HeaderOne from '@/layouts/headers/HeaderOne';
import FooterOne from "@/layouts/footers/FooterOne";

const Error = () => {
  const { t: { notFound: t } } = useI18n();
  return (
    <>
      <HeaderOne />
      <main>
        <Breadcrumb />
        <section className="error-area black-bg-2 z-index-11 py-5">
          <div className="tp-erorr-bg"></div>
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="tp-erorr-content text-center">
                  <h4 className="blog-list__title tp-char-animation text-light my-0 py-0" dir="ltr">4 | <span>0 | </span>4</h4>
                  <h2 className="tp-char-animation text-light">{t.oops}</h2>
                  <h3 className="blog-list__title tp-char-animation text-light">{t.text}</h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterOne />
    </>
  );
};

export default Error;
