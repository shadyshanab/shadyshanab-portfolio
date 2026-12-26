import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CaseStudy, ProjectData } from '@/types/project';
import styles from './CaseStudyArea.module.scss';

interface Props {
    project: ProjectData;
    caseStudy: CaseStudy;
}

const TextGrid = ({ title, items }: { title: string; items: CaseStudy['features'] }) => (
    <section className={styles.section}>
        <h2 className={styles.heading}>{title}</h2>
        <div className={styles.grid}>
            {items.map((item) => (
                <div key={item.title} className={styles.item}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    </section>
);

const CaseStudyArea = ({ project, caseStudy }: Props) => {
    // The first screen is the cover, so the gallery starts from the second.
    const [cover, ...screens] = caseStudy.screens;
    const facts = [
        ['Role', caseStudy.role],
        ['Date', project.date],
        ['Client', project.client],
        ['Services', project.services.join(', ')],
    ];

    return (
        <div className={`${styles.area} tp-port-3-area theme-bg-2`}>
            <div className="container container-1350">
                <h1 className={styles.title}>{project.title}</h1>
                <p className={styles.tagline}>{caseStudy.tagline}</p>
                {project.liveLink !== '#' && (
                    <div className={styles.visit}>
                        <a className="tp-btn-4-1-price sm" href={project.liveLink} target="_blank" rel="noopener noreferrer">
                            Visit Live Site
                        </a>
                    </div>
                )}

                <div className={styles.frame}>
                    <Image src={cover.src} alt={`${project.title}: ${cover.title}`} width={1600} height={1000} sizes="(max-width: 1350px) 100vw, 1350px" preload />
                </div>

                <dl className={styles.stats}>
                    {caseStudy.stats.map((stat) => (
                        <div key={stat.label}>
                            <dt>{stat.label}</dt>
                            <dd>{stat.value}</dd>
                        </div>
                    ))}
                </dl>

                <section className={styles.section}>
                    <h2 className={styles.heading}>Overview</h2>
                    <div className={styles.overview}>
                        <p className={styles.lead}>{project.description}</p>
                        <dl className={styles.facts}>
                            {facts.map(([label, value]) => (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <TextGrid title="What it does" items={caseStudy.features} />

                <section className={styles.section}>
                    <h2 className={styles.heading}>Screens</h2>
                    {caseStudy.screensNote && <p className={styles.note}>{caseStudy.screensNote}</p>}
                    <div className={styles.grid}>
                        {screens.map((screen) => (
                            <figure key={screen.src} className={styles.screen}>
                                <div className={styles.frame}>
                                    <Image src={screen.src} alt={`${project.title}: ${screen.title}`} width={1600} height={1000} sizes="(max-width: 767px) 100vw, 1350px" />
                                </div>
                                <figcaption>
                                    <strong>{screen.title}</strong>
                                    <span>{screen.caption}</span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>

                <TextGrid title="How it's built" items={caseStudy.engineering} />

                <section className={styles.section}>
                    <h2 className={styles.heading}>Tech stack</h2>
                    <ul className={styles.stack}>
                        {caseStudy.stack.map((tech) => <li key={tech}>{tech}</li>)}
                    </ul>
                </section>

                {caseStudy.related && (
                    <section className={styles.section}>
                        <h2 className={styles.heading}>More of the platform</h2>
                        <div className={styles.grid}>
                            {caseStudy.related.map((item) => (
                                <Link key={item.id} href={`/portfolio-details/${item.id}`} className={styles.related}>
                                    <div className={styles.frame}>
                                        <Image src={item.image} alt="" width={1600} height={1000} sizes="(max-width: 767px) 100vw, 660px" />
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default CaseStudyArea;
