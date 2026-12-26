'use client';
import React from 'react';
import Image from 'next/image';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import { site } from '@/config/site';
import award_img from "@/assets/img/about/award-icon.svg";
import HeroImage from '@/assets/img/hero/profile-pic.png';
import { Marked } from '@/i18n/Text';
import Count from '@/components/common/Count';


// In the order of the texts.
const counts = [17, 4, 15];

const AboutAreaHomeOne = () => {
  const { t: { aboutArea: t } } = useI18n();
  return (
    <>
      <section className="tp-about-area fix">
        <div className="container container-large">
          <div className="tp-about-inner pt-145 pb-80" style={{ paddingTop: "145px", paddingBottom: "80px" }}>
            <span className="tp-about-inner-border transition-3"></span>
            <div className="row">
              <div className="col-xl-5 col-lg-5">
                <div className="tp-about-wrapper">
                  <div className="tp-section-title-wrapper p-relative mb-45">
                    <span className="tp-section-subtitle-bg">{t.subtitle}</span>
                    <span className="tp-section-subtitle tp-section-subtitle-1 tp-about-subtitle">{t.subtitle}</span>
                  </div>
                  <div className="tp-about-thumb-wrapper p-relative z-index-1">
                    <div className="tp-about-thumb p-relative z-index-1">
                      <div className="tp-about-thumb-bg-shape include-bg"
                           style={{ backgroundImage: 'url(/assets/img/about/shape/about-shape-1.png)' }}>
                      </div>
                      <Image src={HeroImage} alt={t.portraitAlt} style={{width: "260px", height: "350px"}}/>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-7 col-lg-7">
                <div className="tp-about-desc">
                  <div className="tp-about-award d-inline-block">
                    <div className="tp-about-award-icon d-inline-block" style={{ marginInlineEnd: "15px" }}>
                      <span>
                        <Image src={award_img} alt="" />
                      </span>
                    </div>
                    <div className="tp-about-award-content d-inline-block">
                      <h2 className="tp-about-award-title">{t.title}</h2>
                      <p><bdi>{t.stack}</bdi></p>
                    </div>
                  </div>
                  <div className="tp-about-desc-content mb-40">
                    <p><Marked text={t.text} /></p>
                    <p className="mt-20">
                      <Link href="/about"><span>{t.more}</span></Link>{' '}
                      {t.or} <a href={site.linkedin} target="_blank" rel="me noopener"><span>{t.linkedin}</span></a>
                    </p>
                  </div>
                  <div className="tp-about-fact">
                    <div className="row">
                      {t.counters.map((text, index) => (
                        <div key={index} className="col-md-4 col-sm-6 mb-30">
                          <div className="tp-about-fact-item">
                            <h4 className="d-flex" dir="ltr" style={{ width: "fit-content" }}>
                              <span className="purecounter">
                                <Count number={counts[index]} />
                                </span>+
                              </h4>
                            <p>{text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutAreaHomeOne;
