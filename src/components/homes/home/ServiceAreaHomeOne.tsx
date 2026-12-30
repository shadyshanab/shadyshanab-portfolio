'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import { articlePath } from '@/data/articles';
import { servicePath } from '@/data/services';
import { fill } from '@/i18n/config';
import { Lines } from '@/i18n/Text';
import type { HomeContent } from './content';

import shape_1 from "@/assets/img/services/shape/services-shape-1.png";
import shape_2 from "@/assets/img/services/shape/services-shape-2.png";


interface Panel {
  tab_id: string;
  /** The /services page that says more. */
  service: string;
  /** Keys in `allProjects`. */
  projects: string[];
  /** An article that helps to decide, by slug. */
  article?: string;
}

// In the order of the texts, the most requested services first.
const panels: Panel[] = [
  { tab_id: "One", service: "online-store-developer", projects: ["alsaad-keys", "clara", "veilya"], article: "how-to-start-an-online-store-in-egypt" },
  { tab_id: "Two", service: "web-developer", projects: ["pythonx", "digital-sales", "alrehaili"], article: "website-cost-in-egypt" },
  { tab_id: "Three", service: "mobile-app-developer", projects: ["kemet", "city-stores", "news-app"], article: "app-development-cost-in-egypt" },
  { tab_id: "Four", service: "erp-developer", projects: ["lycee-balzak-erp", "standard-erp", "hr", "inventory-management-system"], article: "erp-modules-where-to-start" },
  { tab_id: "Five", service: "gold-shop-software", projects: ["jewelry"] },
  { tab_id: "Six", service: "software-engineer", projects: ["meetntrain", "meetntrain-dashboard", "venues"] },
  { tab_id: "Seven", service: "software-engineer", projects: ["alsaad-keys", "clara"] },
  { tab_id: "Eight", service: "ux-designer", projects: ["meetntrain-dashboard", "alsaad-keys", "kemet"] },
];

const link_style = { textDecoration: 'underline', textUnderlineOffset: '4px' };

const YELLOW = { backgroundColor: "#FFDB59", color: "#121212" };
const GREEN = { backgroundColor: "#00CC97" };
const PINK = { backgroundColor: "#FF759C" };
const capsule_styles = [GREEN, PINK, YELLOW, YELLOW, GREEN, YELLOW, GREEN, { backgroundColor: "#19B3F1" }, PINK, YELLOW];

const ServiceAreaHomeOne = ({ projects, articles }: Pick<HomeContent, 'projects' | 'articles'>) => {
  const [active, setActive] = useState(0);
  const { t: { servicesArea: t }, services } = useI18n();
  const accordion_data = panels.map((panel, i) => ({ ...panel, ...t.items[i], id: i + 1 }));
  const projectTitle = (id: string) => projects.find((project) => project.id === id)?.title;

  const handleItemClick = (index: number) => {
    setActive(index);
  }

  return (
    <>
      <section className="tp-services-area tp-sv tp-services-bg-text-animation fix" id="tp-sv">
        <div className="container container-large">
          <div className="tp-services-inner pb-195 p-relative z-index-1">

            <span className="tp-services-inner-border tp-vertical-line transition-3"></span>
            <span className="tp-services-inner-border right tp-vertical-line transition-3"></span>

            <div className="tp-services-bottom-text tp-services-bg-text">
              <p>{t.background}</p>
            </div>
            <div className="row gx-0">

              {/* d-flex: the scene is as tall as the accordion, so the pieces land at the bottom of the section */}
              <div className="col-xl-6 col-lg-7 d-flex">
                <div className="tp-services-wrapper w-100 tp-services-capsule-wrapper p-relative pt-100 pr-70" style={{ paddingTop: "100px", }}
                  data-tp-throwable-scene="true">
                  <div className="tp-section-title-wrapper tp_text_anim mb-170">
                    <div className="tp-section-title-inner p-relative">
                      <span className="tp-section-subtitle">{t.subtitle}</span>
                      <h2 className="tp-section-title tp_title_anim"><Lines text={t.title} /></h2>
                    </div>
                    <p><Lines text={t.info} /></p>
                  </div>

                  <div className="tp-services-capsule-item-wrapper">
                    {t.capsules.map((name, i) => (
                      <p key={i} data-tp-throwable-el="">
                        <span className="tp-services-capsule-item" style={capsule_styles[i]}>{name}</span>
                      </p>
                    ))}
                    <p data-tp-throwable-el="">
                      <span className="">
                        <Image src={shape_1} alt="" />
                      </span>
                    </p>
                      <p data-tp-throwable-el="">
                      <span className="">
                        <Image src={shape_1} alt="" />
                      </span>
                      </p>
                  </div>

                </div>
              </div>

              <div className="col-xl-6 col-lg-5">
                <div className="tp-services-accordion tp-accordion tp-accordion-2 pl-70 p-relative" style={{ marginTop: "90px" }}>
                  <span className="tp-services-accordion-border"></span>
                  <div className="accordion" id="accordionExample">

                    {accordion_data.map((item, i) => (
                      <div key={i} onClick={() => handleItemClick(i)} className={`accordion-item tp-services-accordion-item ${active === i ? 'active' : ''}`}>
                        <h3 className="accordion-header" id={`heading${item.tab_id}`}>
                          <button
                            className={`accordion-button ${i === 0 ? '' : 'collapsed'}`}
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse${item.tab_id}`}
                            aria-expanded={`${i === 0 ? 'true' : 'false'}`}
                            aria-controls={`collapse${item.tab_id}`}
                            tabIndex={0}
                          >
                            <span>0{item.id}</span>
                            {item.question}
                          </button>
                        </h3>
                        <div
                          id={`collapse${item.tab_id}`}
                          className={`accordion-collapse collapse ${i === 0 ? 'show' : ''}`}
                          aria-labelledby={`heading${item.tab_id}`}
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p>{item.answer}</p>
                              <p><strong>{t.examples}</strong></p>
                            <ul>
                              {item.projects.map((id) => (
                                <li key={id}><Link href={`/portfolio-details/${id}`}>{projectTitle(id)}</Link></li>
                              ))}
                            </ul>
                            <p className="mt-20">
                              <Link href={servicePath(item.service)} style={link_style}>
                                {fill(t.more, { name: services.find(({ slug }) => slug === item.service)?.name ?? '' })}
                              </Link>
                            </p>
                            {item.article && (
                              <p>
                                <Link href={articlePath(item.article)} style={link_style}>
                                  {articles.find(({ slug }) => slug === item.article)?.title}
                                </Link>
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="accordion-item-border"></span>
                      </div>
                    ))}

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

export default ServiceAreaHomeOne;
