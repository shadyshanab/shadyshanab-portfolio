'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import quote from "@/assets/img/testimonial/quote.svg";

import { gsap } from 'gsap';
import { fill, localeInfo } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';



interface Person {
  /** Shown until there is a photo. */
  initials: string;
  /** A square picture in public/, e.g. /assets/img/testimonial/people/john-samy.jpg */
  photo?: string;
  company: string;
  linkedin: string;
}

// Their names, roles and words are in src/i18n, in the same order.
const people_data: Person[] = [
  { initials: "AE", photo: "/assets/img/testimonial/people/ahmed-elsayed.webp", company: "MeetnTrain", linkedin: "https://www.linkedin.com/in/ahmedtelsayed/" },
  { initials: "KE", photo: "/assets/img/testimonial/people/khalid-el-dhmashawy.webp", company: "MeetnTrain", linkedin: "https://www.linkedin.com/in/khalid-el-dhmashawy/" },
  { initials: "OA", photo: "/assets/img/testimonial/people/omar-alfeky.webp", company: "EgyCodes", linkedin: "https://www.linkedin.com/in/alfekyomar/" },
  { initials: "JS", photo: "/assets/img/testimonial/people/john-samy.webp", company: "MeetnTrain", linkedin: "https://www.linkedin.com/in/johnsamyg/" },
  { initials: "OH", photo: "/assets/img/testimonial/people/omar-hanafy.webp", company: "MeetnTrain", linkedin: "https://www.linkedin.com/in/omar-hanafy/" },
];


// slider a
const slider_a = {
  dots: false,
  arrows: false,
  slidesToShow: 1,
  slidesToScroll: 1,
};
// slider b
const slider_b = {
  dots: false,
  arrows: false,
  centerPadding: "0px",
  slidesToScroll: 1,
  focusOnSelect: true,
  centerMode: true,
};


const TestimonialAreaHomeOne = ({ style }: any) => {
  const { locale, t: { testimonials: t } } = useI18n();
  const { dir } = localeInfo[locale];
  const testimonials = people_data.map((person, i) => ({ ...person, ...t.people[i] }));

  const bg_img = style ? null : "/assets/img/bg/distort-bg.png"

  // react-slick only applies `responsive` once the window is resized, so the count is set here.
  const [people, setPeople] = useState(3);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)');
    const tablet = window.matchMedia('(max-width: 991px)');
    const update = () => setPeople(phone.matches ? 1 : tablet.matches ? 2 : 3);
    update();
    phone.addEventListener('change', update);
    tablet.addEventListener('change', update);
    return () => {
      phone.removeEventListener('change', update);
      tablet.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    let testi_Line_1 = document.querySelectorAll('.tp-testimonial-user-border');

    testi_Line_1.forEach((line, index) => {
      gsap.set(line, {
        width: 0
      });
      gsap.to(line, {
        scrollTrigger: {
          trigger: '.tp-testimonial-user-border',
          start: 'top 90%',
          end: "bottom 80%",
          markers: false,
        },
        width: "100%"
      });
    });

  }, [people])


  const [slider1, setSlider1] = useState<Slider | null>(null);
  const [slider2, setSlider2] = useState<Slider | null>(null);
  const sliderRef = useRef<Slider | null>(null);


  return (
    <>
      <section style={{ backgroundImage: `url(${bg_img})` }} className={`tp-testimonial-area ${style ? 'sv-inner__customize pb-160 black-bg-3' : 'theme-bg tp-bg-light pb-80'} pt-25`}>
        <div className="container">
          {style ? null :
            <div className="row">
              <div className="col-xl-12">
                <div className="tp-testimonial-section-title">
                  <div className="tp-section-title-wrapper tp_text_anim mb-50 text-center">
                    <div className="tp-section-title-inner tp_title_anim p-relative">
                      <span className="tp-section-subtitle">{t.subtitle}</span>
                      <h2 className="tp-section-title">{t.title}</h2>
                    </div>
                    <p>{t.info}</p>
                  </div>
                </div>
              </div>
            </div>
          }

          <div className="row">
            <div className="col-xl-12">
              {/* The slider counts from the left; only the text inside follows the language. */}
              <div className="tp-testimonial-slider ml-70 mr-70" dir="ltr">

                <Slider
                  {...slider_a}
                  asNavFor={slider2 as Slider}
                  ref={(slider) => {
                    setSlider1(slider);
                    sliderRef.current = slider;
                  }}
                  className="tp-testimonial-slider-active swiper-container"
                >
                  {testimonials.map((item) => (
                    <div key={item.linkedin} className="swiper-slide" dir={dir}>
                      <div className="tp-testimonial-item theme-bg-2"
                        style={{ backgroundImage: 'url(/assets/img/testimonial/bg-distort.png)' }}>
                        <div className="tp-testimonial-quote">
                          <Image src={quote} alt="" />
                        </div>
                        <div className="tp-testimonial-content">
                          <p>{fill(t.quote, { text: item.quote })}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>



                <div className="tp-testimonial-thumb-slider">

                  <Slider
                    {...slider_b}
                    slidesToShow={people}
                    centerMode={people !== 2}
                    asNavFor={slider1 as Slider}
                    ref={(slider) => setSlider2(slider)}
                    className="tp-testimonial-nav swiper-container"
                  >
                    {testimonials.map((item) => (
                      <div key={item.linkedin} className="swiper-slide" dir={dir}>
                        <div
                          className="tp-testimonial-user-item d-flex justify-content-center align-items-center">
                          <div className="tp-testimonial-user-thumb">
                            {item.photo
                              ? <Image src={item.photo} alt={item.name} width={128} height={128} style={{ objectFit: 'cover' }} />
                              : <span className="tp-testimonial-user-initials" aria-hidden="true">{item.initials}</span>}
                          </div>
                          <div className="tp-testimonial-user-content">
                            <h3 className="tp-testimonial-user-title">
                              <a href={item.linkedin} target="_blank" rel="noopener noreferrer" aria-label={fill(t.linkedin, { name: item.name })}>
                                {item.name} <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                              </a>
                            </h3>
                            <span className="tp-testimonial-user-designation">{item.role} <b>{item.company}</b></span>
                          </div>
                          <span className="tp-testimonial-user-border"></span>
                        </div>
                      </div>
                    ))}
                  </Slider>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TestimonialAreaHomeOne;
