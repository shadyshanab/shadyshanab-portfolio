'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import dark_logo from '@/assets/img/logo/darklogo.png';
import light_logo from '@/assets/img/logo/whitelogo.png';
import LanguageSwitch from '@/components/common/LanguageSwitch';
import ThemeSwitch from '@/components/common/ThemeSwitch';
import { site } from '@/config/site';
import { servicesPath } from '@/data/services';
import { barePath } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';
import Link from '@/i18n/LocaleLink';
import s from './HeaderOne.module.scss';

const CvIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 1V9.75M8 9.75L10.625 7.125M8 9.75L5.375 7.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => (
  <svg className={s.arrow} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeaderOne = () => {
  const { t } = useI18n();
  const path = barePath(usePathname());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const nav = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLLIElement>(null);

  const links = [
    { href: servicesPath, name: t.common.services },
    { href: '/portfolio-details', name: t.common.projects },
    { href: '/about', name: t.common.about },
    { href: '/blog', name: t.common.blog },
    { href: '/contact', name: t.common.contact },
  ];
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

  // Hides on the way down, comes back on the way up, and fills the line at the bottom.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty('scale', `${room > 0 ? Math.min(1, y / room) : 0} 1`);
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6 || y <= 40) {
        setHidden(y > last && y > 300);
        last = y;
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The highlight behind the links follows the pointer, and rests on the current page.
  const movePill = useCallback((target?: Element | null) => {
    const item = (target ?? nav.current?.querySelector('[aria-current]'))?.closest('li');
    if (!pill.current) return;
    if (!item) { pill.current.style.opacity = '0'; return; }
    Object.assign(pill.current.style, { opacity: '1', left: `${item.offsetLeft}px`, width: `${item.offsetWidth}px` });
  }, []);
  useEffect(() => {
    const rest = () => movePill();
    rest();
    document.fonts?.ready.then(rest);
    window.addEventListener('resize', rest);
    return () => window.removeEventListener('resize', rest);
  }, [movePill, path]);

  // While the menu is open: the page stays still, Escape closes, Tab stays inside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const button = burger.current;
    const { overflow } = root.style;
    root.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button?.focus();
      } else if (event.key === 'Tab') {
        const items = [...(header.current?.querySelectorAll<HTMLElement>('a[href], button') ?? [])].filter((item) => item.checkVisibility());
        const edge = event.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge) {
          event.preventDefault();
          (event.shiftKey ? items[items.length - 1] : items[0])?.focus();
        }
      }
    };
    const wide = window.matchMedia('(min-width: 992px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      root.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const toggleMenu = () => {
    // The menu grows out of the button, wherever the button is. The new centre is applied
    // without a transition first, or the circle would slide there while it grows.
    const box = burger.current?.getBoundingClientRect();
    if (!open && box && menu.current) {
      menu.current.classList.add(s.still);
      menu.current.style.setProperty('--x', `${box.left + box.width / 2}px`);
      menu.current.style.setProperty('--y', `${box.top + box.height / 2}px`);
      void menu.current.offsetWidth;
      menu.current.classList.remove(s.still);
    }
    setOpen(!open);
  };

  const state = [scrolled && s.scrolled, hidden && !open && s.hidden, open && s.open].filter(Boolean).join(' ');

  return (
    <header ref={header} className={`${s.header} ${state}`}>
      <div className={s.bar}>
        <Link className={s.logo} href="/" onClick={() => setOpen(false)}>
          <Image className={s.logoDark} src={dark_logo} alt={t.header.logoAlt} />
          <Image className={s.logoLight} src={light_logo} alt={t.header.logoAlt} />
        </Link>

        <nav className={s.nav} aria-label={t.header.menu}>
          <ul ref={nav} onMouseLeave={() => movePill()} onBlur={() => movePill()}>
            <li ref={pill} className={s.pill} aria-hidden="true" />
            {links.slice(0, -1).map(({ href, name }) => (
              <li key={href} onMouseEnter={(event) => movePill(event.currentTarget)} onFocus={(event) => movePill(event.currentTarget)}>
                <Link href={href} aria-current={isActive(href) ? 'page' : undefined}>
                  <span className={s.roll} data-text={name}><span>{name}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.actions}>
          <ThemeSwitch className={s.round} />
          <span className={s.lang}><LanguageSwitch /></span>
          <a className={`${s.round} ${s.wideOnly}`} href={site.cv} aria-label={t.header.cv} title={t.header.cv}><CvIcon /></a>
          <Link className={`${s.cta} ${s.wideOnly}`} href="/contact" aria-current={isActive('/contact') ? 'page' : undefined}>
            <span className={s.roll} data-text={t.common.contact}><span>{t.common.contact}</span></span>
            <Arrow />
          </Link>
          <button ref={burger} type="button" className={s.burger} onClick={toggleMenu} aria-expanded={open} aria-controls="site-menu" aria-label={open ? t.header.close : t.header.open}>
            <span /><span /><span />
          </button>
        </div>
        <span ref={progress} className={s.progress} aria-hidden="true" />
      </div>

      <div ref={menu} id="site-menu" className={s.menu} inert={!open}>
        <span className={s.sweep} aria-hidden="true" />
        <div className={s.panel}>
          <span className={s.glow} aria-hidden="true" />
          <nav aria-label={t.header.menu}>
            <ul className={s.list}>
              {links.map(({ href, name }, i) => (
                <li key={href} style={{ '--i': i } as React.CSSProperties}>
                  <Link href={href} onClick={() => setOpen(false)} aria-current={isActive(href) ? 'page' : undefined}>
                    <span className={s.number} aria-hidden="true">0{i + 1}</span>
                    <span className={s.mask}><span>{name}</span></span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.foot}>
            <a className={s.mail} dir="ltr" href={`mailto:${site.email}`}>{site.email}</a>
            <div>
              <a href={site.linkedin} target="_blank" rel="me noopener">{t.footer.linkedin}</a>
              <a href={site.github} target="_blank" rel="me noopener">{t.footer.github}</a>
              <a href={site.cv}><CvIcon /> {t.header.cvShort}</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderOne;
