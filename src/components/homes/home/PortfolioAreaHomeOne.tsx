'use client'
import Link from '@/i18n/LocaleLink';
import { useI18n } from '@/i18n/I18nProvider';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from '@/plugins';
import type { HomeContent } from './content';
import ProjectGallery from './ProjectGallery';
import { pinStage } from '@/utils/pinStage';
import RitghtArrowIconPortfolio from '@/svg/home/PortfolioIcons/RitghtArrowIconPortfolio';
import s from './PortfolioAreaHomeOne.module.scss';

gsap.registerPlugin(ScrollTrigger);

const PortfolioAreaHomeOne = ({ projects, featured, gallery }: Pick<HomeContent, 'projects' | 'featured' | 'gallery'>) => {
  const { t: { portfolio: t, tags } } = useI18n();
  const byId = Object.fromEntries(projects.map((project) => [project.id, project]));
  const total = featured.length;
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // The pinned scenes: the left half wipes upward while the right half wipes downward.
  useEffect(() => {
    const el = stage.current;
    if (!el || !track.current) return;
    const holder = track.current;
    const mm = gsap.matchMedia(el);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scenes = gsap.utils.toArray<HTMLElement>('[data-scene]', el);
      const part = (i: number, name: string) => scenes[i].querySelectorAll(`[data-${name}]`);
      const { scrollTrigger, release } = pinStage(holder, el, 0.95 * (total - 1));
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger,
      });
      // Only the scenes on screen are painted; the rest wait hidden.
      gsap.set(scenes.slice(1), { visibility: 'hidden' });
      tl.fromTo('[data-progress]', { scaleY: 1 / total }, { scaleY: 1, ease: 'none', duration: (total - 1) * 1.45 }, 0);

      for (let i = 1; i < total; i++) {
        const at = (i - 1) * 1.45 + 0.3; // 0.45 of rest between wipes
        tl.set(scenes[i], { visibility: 'visible' }, at)
          // Each half slides in while its content slides back by the same amount, so it
          // reads as a wipe but only ever moves layers, which phones do for free.
          .fromTo(part(i, 'story'), { yPercent: 100 }, { yPercent: 0 }, at)
          .fromTo(part(i, 'story-in'), { yPercent: -100 }, { yPercent: 0 }, at)
          .fromTo(part(i, 'detail'), { yPercent: -100 }, { yPercent: 0 }, at)
          .fromTo(part(i, 'detail-in'), { yPercent: 100 }, { yPercent: 0 }, at)
          .fromTo(part(i, 'photo'), { yPercent: -28, scale: 1.18 }, { yPercent: 0, scale: 1 }, at)
          .to(part(i - 1, 'photo'), { yPercent: 18 }, at)
          .to(part(i - 1, 'copy'), { yPercent: -45, autoAlpha: 0, duration: 0.6 }, at)
          .to(part(i - 1, 'device'), { yPercent: -14 }, at)
          .fromTo(part(i, 'copy'), { yPercent: 60 }, { yPercent: 0, ease: 'power2.out' }, at + 0.1)
          .fromTo(part(i, 'device'), { yPercent: 38 }, { yPercent: 0, stagger: 0.05, ease: 'power2.out' }, at + 0.1)
          .set(scenes[i - 1], { visibility: 'hidden' }, at + 1);
      }
      tl.to({}, { duration: 0.15 });

      // The galleries keep drifting for as long as their scene is on screen; an app's two
      // columns pass each other. Every scene is centred at the middle of its rest.
      scenes.forEach((_, i) => {
        const rest = i * 1.45 + (i ? 0.075 : 0);
        const from = i ? rest - 1.225 : 0;
        const to = i < total - 1 ? rest + 1.225 : tl.duration();
        part(i, 'drift').forEach((column) => {
          const way = (column as HTMLElement).dataset.drift === 'down' ? -1 : 1;
          const y = (time: number) => way * 7 * ((rest - time) / 1.225);
          tl.fromTo(column, { yPercent: y(from) }, { yPercent: y(to), ease: 'none', duration: to - from }, from);
        });
      });
      return release;
    });
    return () => mm.revert();
  }, [total]);

  return (
    <section className={s.area}>
      <header className={s.head}>
        <p>{t.subtitle}</p>
        <h2>{t.title}</h2>
      </header>

      <div ref={track} className={s.track}>
      <div ref={stage} className={s.stage}>
        {featured.map(({ id, statement, color, screens, detail, gallery }, i) => {
          const project = byId[id];
          const isApp = screens.length > 1;
          return (
            <article key={id} className={s.scene} data-scene style={{ '--brand': color } as React.CSSProperties}>
              <div className={s.story}>
              <div className={s.slide} data-story>
              <div className={s.fill} data-story-in>
                <div className={s.copy} data-copy>
                  <p className={s.name}>{project.title} <span>{project.technology}</span></p>
                  <h3>{statement}</h3>
                  <Link href={`/portfolio-details/${id}`} aria-label={`${t.view}: ${project.title}`}>
                    {t.view} <RitghtArrowIconPortfolio />
                  </Link>
                </div>
                <div className={isApp ? s.phones : s.browser}>
                  {!isApp && <span className={s.bar} dir="ltr" data-device><i /><i /><i /></span>}
                  {screens.map((src, n) => (
                    <div key={src} data-device>
                      <Image src={src} alt={n ? '' : `${project.title}, ${project.technology} ${tags[project.tag]}`} width={isApp ? 400 : 1600} height={isApp ? 867 : 1000} sizes={isApp ? '(max-width: 767px) 34vw, 18vw' : '(max-width: 767px) 90vw, 50vw'} />
                    </div>
                  ))}
                </div>
              </div>
              </div>
              </div>
              <div className={s.detail}>
              <div className={s.slide} data-detail>
              <div className={s.fill} data-detail-in>
                <div className={isApp ? s.columns : s.mosaic} aria-hidden="true">
                  {(isApp ? [gallery.slice(0, 3), gallery.slice(3)] : [gallery]).map((shots, n) => (
                    <div key={n} data-drift={n ? 'down' : 'up'}>
                      {shots.map(({ src, position }, k) => (
                        <figure key={k}>
                          <Image src={src} alt="" fill sizes={isApp ? '20vw' : '42vw'} style={{ objectPosition: position, transformOrigin: position }} />
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
                <div className={`${s.fill} ${s.single}`} data-photo>
                  <Image src={detail.src} alt="" fill sizes="(max-width: 767px) 160vw, 70vw" style={{ objectPosition: detail.position }} />
                </div>
              </div>
              </div>
              </div>
              <span className={s.srOnly}>{i + 1} / {total}</span>
            </article>
          );
        })}
        <div className={s.seam} aria-hidden="true"><i data-progress /></div>
      </div>
      </div>

      <ProjectGallery gallery={gallery} />
    </section>
  );
};

export default PortfolioAreaHomeOne;
