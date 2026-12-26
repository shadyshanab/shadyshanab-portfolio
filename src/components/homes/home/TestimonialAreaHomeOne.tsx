'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import quote from "@/assets/img/testimonial/quote.svg";

import { gsap } from 'gsap';



interface Testimonial {
  name: string;
  /** Shown until there is a photo. */
  initials: string;
  /** A square picture in public/, e.g. /assets/img/testimonial/people/john-samy.jpg */
  photo?: string;
  role: string;
  company: string;
  linkedin: string;
  quote: string;
}

const subtitle = "Testimonials";
const title = "What my team says";
const info = "Kind words from the managers and teammates I've worked with";

const testimonials: Testimonial[] = [
  {
    name: "Ahmed Elsayed",
    initials: "AE",
    photo: "/assets/img/testimonial/people/ahmed-elsayed.webp",
    role: "CEO at",
    company: "MeetnTrain",
    linkedin: "https://www.linkedin.com/in/ahmedtelsayed/",
    quote: "Shady is truly creative. He builds unique, animated web sections, and he delivers them fast.",
  },
  {
    name: "Khalid El Dhmashawy",
    initials: "KE",
    photo: "/assets/img/testimonial/people/khalid-el-dhmashawy.webp",
    role: "Manager at",
    company: "MeetnTrain",
    linkedin: "https://www.linkedin.com/in/khalid-el-dhmashawy/",
    quote: "Shady works very fast without giving up quality. I find myself thanking him after every release.",
  },
  {
    name: "Omar Alfeky",
    initials: "OA",
    photo: "/assets/img/testimonial/people/omar-alfeky.webp",
    role: "CEO at",
    company: "EgyCodes",
    linkedin: "https://www.linkedin.com/in/alfekyomar/",
    quote: "Shady put great effort into delivering high-quality ERP systems.",
  },
  {
    name: "John Samy",
    initials: "JS",
    photo: "/assets/img/testimonial/people/john-samy.webp",
    role: "Mobile Lead at",
    company: "MeetnTrain",
    linkedin: "https://www.linkedin.com/in/johnsamyg/",
    quote: "Shady is the person I'm most comfortable working with in the company, and he communicates really well.",
  },
  {
    name: "Omar Hanafy",
    initials: "OH",
    photo: "/assets/img/testimonial/people/omar-hanafy.webp",
    role: "Mobile Team at",
    company: "MeetnTrain",
    linkedin: "https://www.linkedin.com/in/omar-hanafy/",
    quote: "Shady is the best person to deal with in the company. He's easy to work with and has great communication skills.",
  },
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
                      <span className="tp-section-subtitle">{subtitle}</span>
                      <h2 className="tp-section-title">{title}</h2>
                    </div>
                    <p>{info}</p>
                  </div>
                </div>
              </div>
            </div>
          }

          <div className="row">
            <div className="col-xl-12">
              <div className="tp-testimonial-slider ml-70 mr-70">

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
                    <div key={item.linkedin} className="swiper-slide">
                      <div className="tp-testimonial-item theme-bg-2"
                        style={{ backgroundImage: 'url(/assets/img/testimonial/bg-distort.png)' }}>
                        <div className="tp-testimonial-quote">
                          <Image src={quote} alt="" />
                        </div>
                        <div className="tp-testimonial-content">
                          <p>“{item.quote}”</p>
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
                      <div key={item.linkedin} className="swiper-slide">
                        <div
                          className="tp-testimonial-user-item d-flex justify-content-center align-items-center">
                          <div className="tp-testimonial-user-thumb">
                            {item.photo
                              ? <Image src={item.photo} alt={item.name} width={128} height={128} style={{ objectFit: 'cover' }} />
                              : <span className="tp-testimonial-user-initials" aria-hidden="true">{item.initials}</span>}
                          </div>
                          <div className="tp-testimonial-user-content">
                            <h3 className="tp-testimonial-user-title">
                              <a href={item.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} on LinkedIn`}>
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
