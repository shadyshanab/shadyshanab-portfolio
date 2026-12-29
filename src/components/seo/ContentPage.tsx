import React from 'react';
import Image from 'next/image';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderOne from '@/layouts/headers/HeaderOne';
import { featuredProjects } from '@/data/featured-projects';
import { getProjects } from '@/data/localized';
import { fill, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { breadcrumbSchema } from '@/lib/seo';
import base from '@/components/portfolio-details-3/CaseStudyArea.module.scss';
import s from './ContentPage.module.scss';
import JsonLd from './JsonLd';

export { base, s };

interface Props {
    locale: Locale;
    /** The pages between Home and this one, then this one. */
    trail: { name: string; path: string }[];
    /** Structured data besides the breadcrumbs. */
    schema?: object[];
    children: React.ReactNode;
}

/** Header, breadcrumbs, content and footer for the text pages. Rendered on the server. */
const ContentPage = ({ locale, trail, schema = [], children }: Props) => (
    <>
        <HeaderOne />
        <main className={`${base.area} tp-port-3-area theme-bg-2`}>
            <div className="container container-1350">
                <nav className={s.trail} aria-label={getDictionary(locale).common.breadcrumb}>
                    <ol>
                        <li><Link href="/">{getDictionary(locale).common.home}</Link></li>
                        {trail.map(({ name, path }, i) => (
                            <li key={path}>
                                {i < trail.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}
                            </li>
                        ))}
                    </ol>
                </nav>
                {children}
            </div>
        </main>
        <FooterOne />
        <JsonLd graph={[...schema, breadcrumbSchema(locale, trail)]} />
    </>
);

export const ProjectCards = ({ locale, ids }: { locale: Locale; ids: string[] }) => {
    const { common, project: t, tags } = getDictionary(locale);
    const projects = getProjects(locale);
    return (
        <div className={base.grid}>
            {ids.map((id) => projects[id]).map(({ id, title, technology, tag, services }) => {
                const alt = fill(t.imageAlt, { title, technology, tag: tags[tag] });
                // A phone screenshot cropped to a wide card shows only its top, so apps show three whole screens.
                const phones = tag === 'mobile app' ? featuredProjects.find((item) => item.id === id)?.screens : undefined;
                return (
                    <Link key={id} href={`/portfolio-details/${id}`} className={base.related}>
                        {phones ? (
                            <span className={`${s.shot} ${s.phones}`}>
                                {phones.map((src, i) => (
                                    <Image key={src} src={src} alt={i === 0 ? alt : ''} width={900} height={1950} sizes="(max-width: 767px) 28vw, 180px" />
                                ))}
                            </span>
                        ) : (
                            <span className={s.shot}>
                                <Image src={`/assets/img/projects/thumbs/${id}.webp`} alt={alt} fill sizes="(max-width: 767px) 100vw, 660px" />
                            </span>
                        )}
                        <h3>{title}</h3>
                        <p><bdi>{technology}</bdi> · {services.slice(0, 3).join(common.listComma)}</p>
                    </Link>
                );
            })}
        </div>
    );
};

export default ContentPage;
