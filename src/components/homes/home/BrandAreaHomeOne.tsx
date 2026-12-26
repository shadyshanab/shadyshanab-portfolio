'use client';
import React from 'react';
import Image from 'next/image';
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';

import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { fill } from '@/i18n/config';
import { Lines } from '@/i18n/Text';
import s from './BrandAreaHomeOne.module.scss';
import meetntrain from "@/assets/img/brand/clients/meetntrain.webp";
import alSaad from "@/assets/img/brand/clients/al-saad.webp";
import kemet from "@/assets/img/brand/clients/kemet.webp";
import pythonx from "@/assets/img/brand/clients/pythonx.webp";
import nabgha from "@/assets/img/brand/clients/nabgha.webp";
import alrehaili from "@/assets/img/brand/clients/alrehaili.webp";
import lyceeBalzac from "@/assets/img/brand/clients/lycee-balzac.webp";

// Real clients. Each logo links to the project built for them; height evens out their visual weight.
const clients = [
    { logo: meetntrain, project: 'meetntrain', height: 36 },
    { logo: alSaad, project: 'alsaad-keys', height: 62 },
    { logo: kemet, project: 'kemet', height: 42 },
    { logo: pythonx, project: 'pythonx', height: 30 },
    { logo: nabgha, project: 'news-app', height: 56 },
    { logo: alrehaili, project: 'alrehaili', height: 52 },
    { logo: lyceeBalzac, project: 'lycee-balzak-erp', height: 52 },
] as const;

const BrandAreaHomeOne = () => {
    const { t: { brands: t } } = useI18n();
    return (
        <>
            <section className="tp-brand-area p-relative">
                <span className="tp-brand-border transition-3"></span>
                <div className="container container-large">
                    <div className="tp-brand-inner p-relative">
                        <span className="tp-brand-inner-border left tp-vertical-line"></span>
                        <span className="tp-brand-inner-border right tp-vertical-line"></span>

                        <div className="row align-items-center">
                            <div className="col-xl-3 col-lg-3 col-md-5">
                                <h2 className="tp-brand-title"><Lines text={t.title} /></h2>
                            </div>
                            <div className="col-xl-9 col-lg-9 col-md-7">
                                <div className="tp-brand-slider">
                                    <Swiper
                                        slidesPerView={5}
                                        spaceBetween={30}
                                        modules={[Autoplay]}
                                        loop
                                        speed={900}
                                        autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
                                        breakpoints={{
                                            320: {
                                                slidesPerView: 2,
                                                spaceBetween: 10,
                                            },
                                            768: {
                                                slidesPerView: 3,
                                                spaceBetween: 20,
                                            },
                                            992: {
                                                slidesPerView: 4,
                                                spaceBetween: 30,
                                            },
                                            1200: {
                                                slidesPerView: 5,
                                                spaceBetween: 40,
                                            },
                                        }}
                                        className="tp-brand-slider-active swiper-container">
                                        {clients.map(({ logo, project, height }) => (
                                            <SwiperSlide key={project} className="swiper-wrapper align-items-center">
                                                <div className={`tp-brand-item swiper-slide ${s.item}`}>
                                                    <Link href={`/portfolio-details/${project}`} aria-label={fill(t.project, { name: t.names[project] })}>
                                                        <Image src={logo} alt={fill(t.logo, { name: t.names[project] })} style={{ height, width: 'auto' }} />
                                                    </Link>
                                                </div>
                                            </SwiperSlide>
                                        ))}

                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BrandAreaHomeOne;
