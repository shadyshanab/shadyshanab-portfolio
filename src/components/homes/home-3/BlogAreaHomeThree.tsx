'use client';
import React from 'react';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import DownArrowIcon from '@/svg/home-3/DownArrowIcon';
import Image from 'next/image';
import PhoneScreens from "@/components/seo/PhoneScreens";
import { articlePath } from "@/data/articles";
import { formatDate } from "@/i18n/config";
import type { HomeContent } from "../home/content";

const BlogAreaHomeThree = ({ articles }: Pick<HomeContent, 'articles'>) => {
  const { locale, t: { blogArea: t } } = useI18n();
  return (
    <>
      <div className="tp-blog-3__area theme-bg-2 pt-50 pb-50 fix">
        <div className="container">
          <div className="tp-blog-3__title-wrap mb-60">
            <div className="row align-items-end">
              <div className="col-xl-6 col-lg-8 col-md-8">
                <div className="tp-blog-3__title-box">
                  <h2 className="tp-section-title-3 tp_title_anim">{t.title}</h2>
                </div>
              </div>
              <div className="col-xl-6 col-lg-4 col-md-4">
                <div className="tp-blog-3__btn text-start text-md-end">
                  <Link className="tp-btn-black-lg" href="/blog">
                    <span className="text"> {t.all}</span>
                    <span className="icon">
                      <DownArrowIcon />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="row gx-50">
            {articles.slice(0, 2).map((item) =>
              <div key={item.slug} className="col-xl-6">
                <div className="tp-blog-3__item mb-70">
                  <div className="tp-blog-3__content">
                    <h3 className="tp-blog-3__content-title">
                      <Link href={articlePath(item.slug)}>{item.title}</Link>
                    </h3>
                    <div className="tp-blog-3__meta-box mb-30 d-flex align-items-center justify-content-between">
                      <div className="tp-blog-3__category">
                        <span>{item.category}</span>
                      </div>
                      <div className="tp-blog-3__meta">
                        <span>{formatDate(locale, item.published)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="tp-blog-3__thumb">
                    <Link href={articlePath(item.slug)} tabIndex={-1} aria-hidden="true">
                      {item.phones ? (
                        <PhoneScreens {...item.phones} alt="" sizes="(max-width: 1199px) 28vw, 180px" className="w-100" />
                      ) : (
                        <Image className="w-100" width={1360} height={880} sizes="(max-width: 1199px) 100vw, 640px" style={{ objectFit: "cover", height: "auto", aspectRatio: "16 / 10" }} src={item.image} alt="" />
                      )}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogAreaHomeThree;
