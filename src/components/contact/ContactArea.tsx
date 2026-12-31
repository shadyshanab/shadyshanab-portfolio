'use client'
import React, { useState } from 'react';
import Image from 'next/image';

import contact_img from "@/assets/img/contact/img.png";
import contact_flower_img_1 from "@/assets/img/contact/contact-flower.png";
import contact_flower_img_2 from "@/assets/img/contact/contact-flower-text.png";
import ContactForm from '../forms/ContactForm';
import { site, whatsappUrl } from '@/config/site';
import { useI18n } from '@/i18n/I18nProvider';
import { Lines } from '@/i18n/Text';


const categories = [
  'erp_system', 'web_design', 'app_design', 'logo', 'digital_marketing',
  'android_development', 'iso_development', 'design_concept', 'other',
] as const;

const ContactArea = () => {
  const { t: { contact: t, common, social, site: about } } = useI18n();
  const categorys = categories.map((id) => ({ id, title: t.interests[id] }));


  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  // Function to toggle the selection of a category
  const toggleSelection = (id: number) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter((categoryId) => categoryId !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };


  return (
    <>
      <div className="contact-inner__area contact-inner__ptb p-relative theme-bg-2">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-11 offset-xl-1">
              <div className="row align-items-center">
                <div className="col-xl-9 col-lg-10">
                  <div className="contact-inner__top-section-title-box mb-70">
                    <span className="contact-inner__subtitle">{t.subtitle}</span>
                    <h1 className="contact-inner__title tp-char-animation tp-hero-3__content">{t.title1} {' '}
                      <span><Image src={contact_img} alt="" /></span> <br />
                      {t.title2}
                    </h1>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-2 d-none d-sm-block text-end">
                  <div className="contact-inner__shape-1 text-center text-lg-end">
                    <Image className="flower-img" src={contact_flower_img_1} alt="" />
                    <Image className="flower-text" src={contact_flower_img_2} alt="" />
                  </div>
                </div>
              </div>
              <div className="contact-inner__mail-box mb-90">
                <div className="row">
                  <div className="col-xl-6 col-lg-6 col-md-6">
                    <div className="contact-inner__mail-info">
                      <span>{t.emailMe}</span>
                      <a className="email-font" dir="ltr" href={`mailto:${site.email}`}>{site.email}</a>
                    </div>
                    <div className="contact-inner__mail-info mt-30">
                      <span>{t.whatsappMe}</span>
                      <a className="email-font" dir="ltr" href={whatsappUrl(social.whatsappMessage)} target="_blank" rel="noopener">{site.whatsapp.label}</a>
                    </div>
                  </div>
                  <div className="col-xl-6 col-lg-6 col-md-6">
                    <div className="contact-inner__mail-text">
                      <p><strong><a className="tp-business-link" href={site.googleBusiness} target="_blank" rel="noopener"><bdi>{site.businessName}</bdi></a></strong>{common.listComma}{about.city}{common.listComma}{about.areas[0]}</p>
                      <p><Lines text={t.info} /></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="contact-inner__category mb-85">
                  <h2 className="contact-inner__category-title">{t.interested}</h2>
                  <div className="contact-inner__category-wrapper">
                    {categorys.map((item, index) => (
                      <label key={index}
                        htmlFor={item.id}
                        onClick={() => toggleSelection(index)}
                        className={`contact-category-btn ${selectedCategories.includes(index) ? 'active' : ''}`}>
                        {item.title}
                      </label>
                    ))}
                    {categorys.map((item, index) => (
                      <input key={index} type="checkbox" id={item.id} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <ContactForm interests={selectedCategories.map((index) => categorys[index].title)} />
          </div>
        </div>
      </div>

    </>
  );
};

export default ContactArea;
