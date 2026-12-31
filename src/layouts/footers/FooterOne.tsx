'use client';
import React from 'react';
import { CopyRight } from '@/components/common/SocialLinks';
import BehanceIconFooter from '@/svg/home/FooterIcons/BehanceIconFooter';
import GoogleIconFooter from '@/svg/home/FooterIcons/GoogleIconFooter';
import InstagramIconFooter from '@/svg/home/FooterIcons/InstagramIconFooter';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import Linkedin from "@/svg/icons/Linkedin";
import Github from "@/svg/icons/Github";
import { site } from "@/config/site";
import { servicePath, servicesPath } from "@/data/services";
import { Lines } from "@/i18n/Text";


const contacts = [
  { key: 'linkedin', user_name: "in/shadyshanab", icon: <Linkedin width={'20'} height={'20'}/>, link: site.linkedin },
  { key: 'github', user_name: "@shadyshanab", icon: <Github fill={"#000"}/>, link: site.github },
  { key: 'email', user_name: site.email, icon: <GoogleIconFooter />, link: `mailto:${site.email}` },
] as const;

const FooterOne = ({ style }: any) => {
  const bg_img = style ? "/assets/img/footer/overly-bg-2.png" : "/assets/img/skill/bg-distort.png";
  const { t: { common, footer: t, privacy, site: about }, services } = useI18n();

  // The menu in the header holds the main pages; this list holds every page.
  const footer_links = [
    { href: '/', name: common.home },
    { href: '/about', name: common.about },
    { href: servicesPath, name: common.services },
    ...services.map(({ slug, name }) => ({ href: servicePath(slug), name })),
    { href: '/portfolio-details', name: common.projects },
    { href: '/blog', name: common.blog },
    { href: '/contact', name: common.contact },
    { href: '/privacy', name: privacy.title },
  ];

  return (
    <>
      <footer>
        <div className={`tp-footer-bg ${style ? "tp-footer__customize  black-bg-3" : "tp-footer-bg-light theme-bg-2"} p-relative fix z-index-1`}
          style={{ backgroundImage: `url(${bg_img})` }}>
          <div className="tp-footer-circle-1">
            <span></span>
          </div>
          <div className="tp-footer-circle-2">
            <span></span>
          </div>
          <div className="tp-footer-circle-3" data-speed=".7">
            <span></span>
          </div>
          <div className={`tp-footer-area ${style ? "tp-footer-inner__customize" : ""} pb-80 pt-100`}>
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="tp-footer-content text-center">
                    <h2 className={`tp-footer-title ${style ? "" : "big"} tp_title_anim`}><Lines text={t.title} /></h2>
                  </div>
                </div>
              </div>
              {style ?
                <div className="tp-footer-btn-box">
                  <div className="row">
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="tp-footer-btn text-center">
                        <Link className="tp-btn-white-xl w-100" href="/contact">
                          <div>
                            <span>{t.discuss}</span>
                          </div>
                        </Link>
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="tp-footer-btn text-center">
                        <a className="tp-btn-grey-xl w-100" target="_blank" href={`mailto:${site.email}`}>
                          <div>
                            <span>{t.write}</span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                :
                <div className="tp-footer-btn-box">
                  <div className="row">
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="tp-footer-btn text-center ">
                        <a className="tp-btn-green w-100" href={`mailto:${site.email}`}>
                          <div>
                            <span>{t.write}</span>
                          </div>
                        </a>
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6">
                      <div className="tp-footer-btn text-center ">
                        <Link className="tp-btn-white-xl w-100" href="/contact">
                          <div>
                            <span>{t.discuss}</span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              }

              <div className="row gx-50">
                {contacts.map((item, index) => (
                  <div key={index} className="col-xl-4 col-lg-4 col-md-6" style={{ marginBottom: "30px" }}>
                    <a href={item.link} target="_blank" rel="me noopener">
                      <div className="tp-footer-social-item d-flex align-items-center justify-content-between">
                        <span className="tp-footer-anim-border"></span>
                        <div className="tp-footer-social-text z-index-1">
                          <span className="child-1">{t[item.key]}</span>
                          <span className="child-2" dir="ltr">{item.user_name}</span>
                        </div>
                        <div className="tp-footer-social-icon z-index-1">
                          <span>
                            {item.icon}
                          </span>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>

              <nav className="tp-footer-links" aria-label={common.sitePages}>
                {footer_links.map(({ href, name }) => <Link key={href} href={href}>{name}</Link>)}
              </nav>

              <p className="tp-footer-business">
                <a className="tp-business-link" href={site.googleBusiness} target="_blank" rel="noopener"><bdi>{site.businessName}</bdi></a>{common.listComma}{about.city}{common.listComma}{about.areas[0]}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterOne;
