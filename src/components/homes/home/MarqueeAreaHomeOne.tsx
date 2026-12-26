'use client'
import React from 'react';
import Image from 'next/image';
import Slider from "react-slick";
import { useI18n } from '@/i18n/I18nProvider';
import { localeInfo } from '@/i18n/config';

import smile from '@/assets/img/marquee/smile.svg';
import stroke from '@/assets/img/marquee/stroke.svg';

const setting = {
  speed: 7000,
  autoplay: true,
  autoplaySpeed: 0,
  centerMode: true,
  cssEase: 'linear',
  slidesToShow: 1,
  slidesToScroll: 1,
  variableWidth: true,
  infinite: true,
  initialSlide: 1,
  arrows: false,
  buttons: false,
  focusOnSelect: true,
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
      }
    },
    {
      breakpoint: 992,
      settings: {
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
}

const MarqueeAreaHomeOne = () => {
  const { locale, t } = useI18n();
  const { dir } = localeInfo[locale];
  return (
    <>
      <div className="tp-marquee-area z-index-5">
        <div className="tp-marquee-wrapper">
          <div className="tp-marquee-slider fix" dir="ltr">
            <Slider {...setting} rtl={dir === 'rtl'} className="tp-marquee-slider-active d-flex align-items-center ">
              {t.marquee.map((text, index) => (
                <div key={index} className="tp-marquee-item" dir={dir}>
                  <p>{text} <Image src={index % 2 ? stroke : smile} alt="" /></p>
                </div>
              ))}
            </Slider>

          </div>
        </div>
      </div>
    </>
  );
};

export default MarqueeAreaHomeOne;
