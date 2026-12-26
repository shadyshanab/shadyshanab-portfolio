'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin, ScrollTrigger } from '@/plugins';
import { isNativeScroll, pinStage } from '@/utils/pinStage';
import HeroHand from "@/assets/img/hero/hero-hand.png";
import HeroImage from '@/assets/img/hero/profile-picture.png';
import HeroArrowIcon from '@/svg/home/HeroIcons/HeroArrowIcon';
import { HeroSocialLinks } from '@/components/common/SocialLinks';
import type { DigitalWorld, WorldTheme } from './digitalWorld';
import s from './HeroAreaHome.module.scss';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const hero_content = {
  slide_text: "Shady Shanab • Web Developer • UX Designer • App Developer •",
  sub_title: "Hello There!",
  title_1: "I am Shady Shanab a",
  words: ["Web", "App", "ERP", "UX"],
  title_2: "Developer",
  sm_info: "I design and build websites, mobile apps and ERP systems with React and Next.js. Based in Cairo, Egypt.",
  btn_text: <>Get <br /> In Touch</>,
};
const { slide_text, sub_title, title_1, words, title_2, sm_info, btn_text } = hero_content;

const readTheme = (): WorldTheme =>
  document.documentElement.getAttribute('tp-theme') === 'tp-theme-light' ? 'light' : 'dark';

const HeroAreaHome = () => {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const flight = useRef<ScrollTrigger | null>(null);
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => setCurrentWord((prev) => (prev + 1) % words.length), 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el || !track.current) return;
    const holder = track.current;
    const mm = gsap.matchMedia(el);
    const find = <T extends HTMLElement>(selector: string) => el.querySelector<T>(selector)!;
    const portal = find('[data-portal]');
    const canvas = find<HTMLCanvasElement>('[data-world]');
    const frame = find('[data-frame]');
    const bar = find('[data-bar]');
    const ground = find('[data-ground]');

    // `open`: the window sliding open on arrival. `flight`: scroll progress.
    const view = { open: 1, flight: 0 };
    let world: DigitalWorld | undefined;
    let box = { left: 0, top: 0, width: 1, height: 1, stageW: 1, stageH: 1 };
    const enterEase = gsap.parseEase('power2.in');

    // The window grows by widening a clip over a full-size canvas. Nothing is
    // scaled up, so the browser never has to paint an oversized layer.
    const draw = () => {
      const e = enterEase(Math.min(1, view.flight / 0.3));
      const halfW = (box.width / 2) * view.open;
      const left = (box.left + box.width / 2 - halfW) * (1 - e);
      const right = (box.stageW - box.left - box.width / 2 - halfW) * (1 - e);
      const top = box.top * (1 - e);
      const bottom = (box.stageH - box.top - box.height) * (1 - e);
      portal.style.clipPath = e >= 1 ? 'none' : `inset(${top}px ${right}px ${bottom}px ${left}px round ${18 * (1 - e)}px)`;
      bar.style.transform = `translate(${left}px, ${top}px)`;
      bar.style.opacity = String(1 - e);
      frame.style.opacity = String(view.open < 1 ? 0 : Math.max(0, 1 - e * 8));
      ground.style.opacity = String(e);
      world?.setProgress(view.flight, (top + box.stageH - bottom) / 2 / box.stageH);
    };
    const measure = () => {
      box = { left: frame.offsetLeft, top: frame.offsetTop, width: frame.offsetWidth, height: frame.offsetHeight, stageW: el.clientWidth, stageH: el.clientHeight };
      world?.resize(box.stageW, box.stageH);
      draw();
    };
    const resizer = new ResizeObserver(measure);
    resizer.observe(el);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    const sync = () => world?.setRunning(visible && !still.matches);
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    watcher.observe(el);
    still.addEventListener('change', sync);
    const themes = new MutationObserver(() => world?.setTheme(readTheme()));
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['tp-theme'] });

    let gone = false;
    const font = getComputedStyle(el).fontFamily;
    Promise.all([import('./digitalWorld'), document.fonts.load(`700 104px ${font}`).catch(() => null)])
      .then(([{ createDigitalWorld }]) => {
        if (gone) return;
        world = createDigitalWorld(canvas, { ribbon: slide_text, font, theme: readTheme(), lite: isNativeScroll() });
        measure();
        sync();
        canvas.style.opacity = '1';
      })
      .catch((error) => console.warn('Hero world unavailable, showing the plain backdrop instead.', error));

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Arrival: the window slides open while the portrait and title rise.
      view.open = 0;
      draw();
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .to(view, { open: 1, duration: 1.5, ease: 'expo.inOut', onUpdate: draw }, 0.1)
        .fromTo('[data-portrait-in]', { yPercent: 14, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.2 }, 0.7)
        .fromTo('[data-rise]', { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.12 }, 0.8)
        .fromTo('[data-fade]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 1.2);

      // Flight: the portrait steps aside at its own size, and the camera goes in.
      const { scrollTrigger, release } = pinStage(holder, el, 3);
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger });
      flight.current = tl.scrollTrigger ?? null;
      tl.to(view, { flight: 1, duration: 1, onUpdate: draw }, 0)
        .to('[data-cue]', { autoAlpha: 0, duration: 0.05 }, 0)
        .to('[data-portrait]', { yPercent: 45, duration: 0.17, ease: 'power1.in' }, 0)
        .to('[data-portrait]', { autoAlpha: 0, duration: 0.1 }, 0.07)
        .to('[data-title]', { scale: 1.5, duration: 0.2, ease: 'power1.in' }, 0)
        .to('[data-title]', { autoAlpha: 0, duration: 0.09 }, 0.1);

      return () => {
        release();
        flight.current = null;
        view.open = 1;
        view.flight = 0;
        draw();
      };
    });

    // The camera leans toward a real pointer.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') world?.setPointer(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    };
    el.addEventListener('pointermove', onMove);

    return () => {
      gone = true;
      mm.revert();
      el.removeEventListener('pointermove', onMove);
      still.removeEventListener('change', sync);
      resizer.disconnect();
      watcher.disconnect();
      themes.disconnect();
      world?.dispose();
    };
  }, []);

  // The scroll cue plays the whole flight; without it, jump to the next section.
  const enter = () => {
    if (flight.current) {
      // The site sets `scroll-behavior: smooth`, which would fight a per-frame scroll tween.
      const root = document.documentElement;
      const restore = () => { root.style.scrollBehavior = ''; };
      root.style.scrollBehavior = 'auto';
      gsap.to(window, {
        scrollTo: { y: flight.current.end, autoKill: true, onAutoKill: restore },
        duration: 3.2,
        ease: 'power1.inOut',
        onComplete: restore,
        onInterrupt: restore,
      });
    } else {
      track.current?.nextElementSibling?.scrollIntoView();
    }
  };

  return (
    <div ref={track} className={s.track}>
    <section ref={stage} className={s.stage}>
      <div className={s.portal} data-portal aria-hidden="true">
        <canvas data-world />
        <div className={s.ground} data-ground />
        <span className={s.bar} data-bar><i /><i /><i /></span>
      </div>
      <div className={s.front}>
      <div className={s.portrait} data-portrait>
        <div data-portrait-in>
          <Image src={HeroImage} alt="Shady Shanab, web, mobile and ERP developer and UX designer" preload sizes="(max-width: 767px) 90vw, 60vh" />
        </div>
      </div>
      <div className={s.frame} data-frame aria-hidden="true" />

      <div className={s.lens}>
        <div className={s.title} data-title>
          <p className={s.hello}>
            <span data-rise>{sub_title} <Image src={HeroHand} alt="" /></span>
          </p>
          <h1>
            <span className={s.srOnly}>{title_1} web, mobile app and ERP developer and UX designer</span>
            <span className={s.line} aria-hidden="true"><span className={s.name} data-rise>{title_1}</span></span>
            <span className={s.line} aria-hidden="true">
              <span className={s.role} data-rise>
                <span className={s.words}>
                  {words.map((word, i) => (
                    <b key={word} data-state={i === currentWord ? 'in' : i === (currentWord + words.length - 1) % words.length ? 'out' : 'next'}>
                      {word}
                    </b>
                  ))}
                </span>
                {title_2}
              </span>
            </span>
          </h1>
        </div>
      </div>

      <div className={s.hud}>
        <div className={s.lead}>
          <div className={s.cta} data-fade>
            <div className="tp-hover-btn-wrapper">
              <Link href="/contact" className="tp-hover-btn tp-hover-btn-item tp-btn-circle">
                <span className="tp-btn-circle-text">{btn_text}</span>
                <span className="tp-btn-circle-arrow"><HeroArrowIcon /></span>
                <i className="tp-btn-circle-dot"></i>
              </Link>
            </div>
          </div>
          <p className={s.info} data-fade>{sm_info}</p>
        </div>
        <div className={s.cueWrap} data-fade>
          <button type="button" className={s.cue} data-cue onClick={enter} aria-label="Scroll into the portfolio"><span /></button>
        </div>
      </div>
      <div className={s.social} data-fade><HeroSocialLinks /></div>
      </div>
    </section>
    </div>
  );
};

export default HeroAreaHome;
