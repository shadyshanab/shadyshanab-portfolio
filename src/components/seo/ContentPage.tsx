import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderOne from '@/layouts/headers/HeaderOne';
import { allProjects } from '@/data/portfolio-data';
import { breadcrumbSchema } from '@/lib/seo';
import base from '@/components/portfolio-details-3/CaseStudyArea.module.scss';
import s from './ContentPage.module.scss';
import JsonLd from './JsonLd';

export { base, s };

interface Props {
    /** The pages between Home and this one, then this one. */
    trail: { name: string; path: string }[];
    /** Structured data besides the breadcrumbs. */
    schema?: object[];
    children: React.ReactNode;
}

/** Header, breadcrumbs, content and footer for the text pages. Rendered on the server. */
const ContentPage = ({ trail, schema = [], children }: Props) => (
    <>
        <HeaderOne />
        <main className={`${base.area} tp-port-3-area theme-bg-2`}>
            <div className="container container-1350">
                <nav className={s.trail} aria-label="Breadcrumb">
                    <ol>
                        <li><Link href="/">Home</Link></li>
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
        <JsonLd graph={[...schema, breadcrumbSchema(trail)]} />
    </>
);

export const ProjectCards = ({ ids }: { ids: string[] }) => (
    <div className={base.grid}>
        {ids.map((id) => allProjects[id]).map((project) => (
            <Link key={project.id} href={`/portfolio-details/${project.id}`} className={base.related}>
                <span className={s.shot}>
                    <Image src={`/assets/img/projects/thumbs/${project.id}.webp`} alt={`${project.title}, ${project.technology} ${project.tag}`} fill sizes="(max-width: 767px) 100vw, 660px" />
                </span>
                <h3>{project.title}</h3>
                <p>{project.technology} · {project.services.slice(0, 3).join(', ')}</p>
            </Link>
        ))}
    </div>
);

export default ContentPage;
