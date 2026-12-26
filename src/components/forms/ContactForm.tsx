'use client';
import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { site } from "@/config/site";
import { contactSchema, type ContactFields } from "@/lib/contact";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';

const ContactForm = ({ interests }: { interests: string[] }) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isFocused2, setIsFocused2] = useState<boolean>(false);
  const [isFocused3, setIsFocused3] = useState<boolean>(false);
  const [isFocused4, setIsFocused4] = useState<boolean>(false);


  const { register, handleSubmit, reset, formState: { errors, isSubmitting }, } = useForm<ContactFields>({ resolver: yupResolver(contactSchema), });
  const honeypot = useRef<HTMLInputElement>(null);
  const onSubmit = async (data: ContactFields) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          interests,
          leave_empty: honeypot.current?.value ?? '',
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
    } catch {
      // Keep what they wrote, so nothing is lost.
      toast.error(`Your message was not sent. Please try again, or email ${site.email}.`, { autoClose: 10000 });
      return;
    }
    toast.success("Thank you! Your message was sent.");
    setIsFocused(false);
    setIsFocused2(false);
    setIsFocused3(false);
    setIsFocused4(false);
    reset();
  };


  // handle focus and blur events 

  const handleFocus = () => {
    setIsFocused(true);
  };
  const handleFocus2 = () => {
    setIsFocused2(true);
  };
  const handleFocus3 = () => {
    setIsFocused3(true);
  };
  const handleFocus4 = () => {
    setIsFocused4(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.target.value === '') {
      setIsFocused(false);
    }
  };
  const handleBlur2 = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.target.value === '') {
      setIsFocused2(false);
    }
  };
  const handleBlur3 = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.target.value === '') {
      setIsFocused3(false);
    }
  };
  const handleBlur4 = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.target.value === '') {
      setIsFocused4(false);
    }
  };


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: 'none' }} aria-hidden="true">
          <input ref={honeypot} type="text" name="leave_empty" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="contact-inner__wrapper">
          <div className="postbox__comment-form">
            <h3 className="contact-inner__form-title">Request A Quote</h3>
            <div className="row gx-20">
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <div className="postbox__comment-input mb-35">
                  <input type="text" className="inputText" {...register("name")} onFocus={handleFocus} onBlur={handleBlur} />
                  <span className={`floating-label ${isFocused ? 'floating-label-floated' : ''}`}>Your  Name</span>
                  <p className="form_error">{errors.name?.message}</p>
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <div className="postbox__comment-input mb-35">
                  <input type="text" className="inputText" {...register("company")} onFocus={handleFocus2} onBlur={handleBlur2} />
                  <span className={`floating-label ${isFocused2 ? 'floating-label-floated' : ''}`}>Company (optional)</span>
                  <p className="form_error">{errors.company?.message}</p>
                </div>
              </div>
              <div className="col-xxl-12">
                <div className="postbox__comment-input mb-35">
                  <input type="text" className="inputText" {...register("email")} onFocus={handleFocus3} onBlur={handleBlur3} />
                  <span className={`floating-label ${isFocused3 ? 'floating-label-floated' : ''}`}>Your Email</span>
                  <p className="form_error">{errors.email?.message}</p>
                </div>
              </div>
              <div className="col-xxl-12">
                <div className="postbox__comment-input mb-20">
                  <textarea className="textareaText" {...register("message")} onFocus={handleFocus4} onBlur={handleBlur4}></textarea>
                  <span className={`floating-label-2 ${isFocused4 ? 'floating-label-floated' : ''}`}>Your Comment</span>
                  <p className="form_error">{errors.message?.message}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xxl-12">
              <div className="postbox__comment-btn">
                <button type="submit" className="tp-btn-grey-lg" disabled={isSubmitting}>
                  <span>
                    <i>{isSubmitting ? 'Sending...' : 'Send Message'}</i>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default ContactForm;