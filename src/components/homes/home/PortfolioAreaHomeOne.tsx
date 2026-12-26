'use client'
import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from '@/plugins';
import { allProjects } from '@/data/portfolio-data';
import { featuredProjects } from '@/data/featured-projects';
import { pinStage } from '@/utils/pinStage';
import RitghtArrowIconPortfolio from '@/svg/home/PortfolioIcons/RitghtArrowIconPortfolio';
import s from './PortfolioAreaHomeOne.module.scss';

gsap.registerPlugin(ScrollTrigger);

const portfolio_content = {
  subtitle: 'Project',
  title: 'Latest projects',
  index_title: 'All projects',
  link_text: 'View Project',
};
const { subtitle, title, index_title, link_text } = portfolio_content;
const projects = Object.values(allProjects);
const total = featuredProjects.length;
// Small local thumbnails, so the hover preview appears at once.
const thumb = (id: string) => `/assets/img/projects/thumbs/${id}.webp`;
const pad = (n: number) => String(n).padStart(2, '0');

const PortfolioAreaHomeOne = () => {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<string | null>(null);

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
          .to('[data-count]', { yPercent: (-100 / total) * i, duration: 0.6 }, at + 0.2)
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
  }, []);

  // The index: a picture of the hovered project follows the pointer.
  useEffect(() => {
    const area = list.current;
    const card = preview.current;
    if (!area || !card || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const x = gsap.quickTo(card, 'x', { duration: 0.6, ease: 'power3.out' });
    const y = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3.out' });
    const onMove = (e: PointerEvent) => {
      const box = area.getBoundingClientRect();
      x(Math.min(e.clientX - box.left + 28, box.width - card.offsetWidth));
      y(e.clientY - box.top - card.offsetHeight / 2);
    };
    area.addEventListener('pointermove', onMove);
    return () => {
      area.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(card);
    };
  }, []);

  const shown = hovered ? allProjects[hovered] : null;

  return (
    <section className={s.area}>
      <header className={s.head}>
        <p>{subtitle}</p>
        <h2>{title}</h2>
      </header>

      <div ref={track} className={s.track}>
      <div ref={stage} className={s.stage}>
        {featuredProjects.map(({ id, statement, color, screens, detail, gallery }, i) => {
          const project = allProjects[id];
          const isApp = screens.length > 1;
          return (
            <article key={id} className={s.scene} data-scene style={{ '--brand': color } as React.CSSProperties}>
              <div className={s.story}>
              <div className={s.slide} data-story>
              <div className={s.fill} data-story-in>
                <div className={s.copy} data-copy>
                  <p className={s.name}>{project.title} <span>{project.technology}</span></p>
                  <h3>{statement}</h3>
                  <Link href={`/portfolio-details/${id}`} aria-label={`${link_text}: ${project.title}`}>
                    {link_text} <RitghtArrowIconPortfolio />
                  </Link>
                </div>
                <div className={isApp ? s.phones : s.browser}>
                  {!isApp && <span className={s.bar} data-device><i /><i /><i /></span>}
                  {screens.map((src, n) => (
                    <div key={src} data-device>
                      <Image src={src} alt={n ? '' : `${project.title}, ${project.technology} ${project.tag}`} width={isApp ? 400 : 1600} height={isApp ? 867 : 1000} sizes={isApp ? '(max-width: 767px) 34vw, 18vw' : '(max-width: 767px) 90vw, 50vw'} />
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
        <div className={s.seam} aria-hidden="true">
          <span className={s.rail}><i data-progress /></span>
          <span className={s.count}>
            <span data-count>{featuredProjects.map(({ id }, i) => <b key={id}>{pad(i + 1)}</b>)}</span>
          </span>
          <span className={s.scroll}>Scroll</span>
        </div>
      </div>
      </div>

      <div className={s.index}>
        <h3>{index_title} <sup>{projects.length}</sup></h3>
        <div ref={list} className={s.list} onPointerLeave={() => setHovered(null)}>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <Link href={`/portfolio-details/${project.id}`} onPointerEnter={() => setHovered(project.id)}>
                  <span className={s.rowTitle}>{project.title}</span>
                  <span>{project.technology}</span>
                  <span>{project.tag}</span>
                  <span>{project.date}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div ref={preview} className={s.preview} data-open={!!shown && loaded === shown.id} aria-hidden="true">
            {shown && <Image key={shown.id} src={thumb(shown.id)} unoptimized alt="" fill sizes="340px" loading="eager" onLoad={() => setLoaded(shown.id)} />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioAreaHomeOne;
