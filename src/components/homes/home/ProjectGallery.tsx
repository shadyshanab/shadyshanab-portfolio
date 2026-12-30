'use client'
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { isNativeScroll } from '@/utils/pinStage';
import RitghtArrowIconPortfolio from '@/svg/home/PortfolioIcons/RitghtArrowIconPortfolio';
import type { HomeContent } from './content';
import s from './ProjectGallery.module.scss';

/**
 * A grid of windows. The pictures almost stand still on the screen while the lines
 * travel over them, so each row looks lifted by its lines as you scroll.
 */
const ProjectGallery = ({ gallery }: Pick<HomeContent, 'gallery'>) => {
  const { t: { portfolio: t, tags } } = useI18n();
  const grid = useRef<HTMLUListElement>(null);
  const last = gallery.length - 1;
  // Wide tiles fill the grid to its last corner, however many projects there are.
  const spare = (3 - (gallery.length % 3)) % 3;

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // On touch screens a script always runs a moment behind the finger, which makes the pictures
    // move with the page and jump back. There the browser ties them to the scroll itself.
    if (isNativeScroll() && CSS.supports('animation-timeline: view()')) {
      el.dataset.native = '';
      return () => { delete el.dataset.native; };
    }

    const pictures = gsap.utils.toArray<HTMLElement>('[data-picture]', el);
    let y: number[] = [];

    // Measured on every frame, because the sections above can still change height after loading.
    const move = () => {
      const screen = window.innerHeight;
      const hold = parseFloat(getComputedStyle(el).getPropertyValue('--hold'));
      const next = pictures.map((picture, i) => {
        const tile = picture.parentElement!.getBoundingClientRect();
        // In place at the middle of the screen; away from it the picture hangs back.
        const reach = (screen + tile.height) / 2;
        return -hold * gsap.utils.clamp(-reach, reach, tile.top + tile.height / 2 - screen / 2);
      });
      next.forEach((value, i) => {
        if (value !== y[i]) pictures[i].style.transform = `translate3d(0, ${value.toFixed(2)}px, 0)`;
      });
      y = next;
    };

    const observer = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(move);
      if (!entry.isIntersecting) return;
      y = [];
      gsap.ticker.add(move);
    }, { rootMargin: '200px' });
    observer.observe(el);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(move);
    };
  }, []);

  return (
    <div className={s.gallery}>
      <h3 className={s.heading}>{t.indexTitle} <sup>{gallery.length}</sup></h3>
      <ul ref={grid} className={s.grid}>
        {gallery.map(({ id, title, technology, tag, date, color, screens, position }, i) => {
          const isApp = screens.length > 1;
          const wide = (spare > 0 && i === 0) || (spare > 1 && i === last);
          return (
            <li
              key={id}
              data-wide={wide || undefined}
              data-wide-pair={(i === 0 && gallery.length % 2 === 1) || undefined}
              style={{ '--brand': color } as React.CSSProperties}
            >
              <div className={s.picture} data-picture>
                {isApp ? (
                  <div className={s.phones}>
                    {screens.map((src, n) => (
                      <div key={src}>
                        <Image src={src} alt={n ? '' : `${title}, ${technology} ${tags[tag]}`} fill sizes="(max-width: 575px) 32vw, (max-width: 991px) 17vw, 12vw" />
                      </div>
                    ))}
                  </div>
                ) : (
                  // Wide tiles are filled by the screenshot; the others show all of it in a window.
                  <div className={s.site}>
                    <span className={s.bar} dir="ltr" aria-hidden="true"><i /><i /><i /></span>
                    <div>
                      <Image
                        src={screens[0]}
                        alt={`${title}, ${technology} ${tags[tag]}`}
                        fill
                        sizes={wide ? '(max-width: 991px) 100vw, 67vw' : '(max-width: 575px) 90vw, (max-width: 991px) 45vw, 30vw'}
                        style={{ objectPosition: position }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className={s.caption}>
                <h4><Link href={`/portfolio-details/${id}`}>{title}</Link></h4>
                <p><span>{technology}</span><span>{date}</span></p>
              </div>
              <span className={s.arrow} aria-hidden="true"><RitghtArrowIconPortfolio /></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProjectGallery;
