import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeaderOne from '@/layouts/headers/HeaderOne';
import { getProjects } from '@/data/localized';
import { allProjects } from '@/data/portfolio-data';
import { fill } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { readParams } from '@/i18n/params';
import PortfolioDetailsThree from '@/components/portfolio-details-3';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, pageMetadata, personSchema, projectSchema, summarize } from '@/lib/seo';

export async function generateStaticParams() {
    return Object.keys(allProjects).map((id) => ({ id }));
}

type PageProps = { params: Promise<{ lang: string; id: string }> };

// Dynamic metadata per project for rich SEO and social previews
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, id } = await readParams(params);
    const project = getProjects(locale)[id];
    const { project: t, notFound: missing } = getDictionary(locale);
    if (!project) return { title: missing.metaTitle };

    const path = `/portfolio-details/${id}`;
    return pageMetadata({
        locale,
        title: fill(t.metaTitle, { title: project.title, technology: project.technology, kind: t.kinds[project.tag] }),
        description: summarize(project.description),
        path,
        imageFrom: path,
    });
}

const PortfolioDetailsPage = async ({ params }: PageProps) => {
    const { locale, id } = await readParams(params);
    const projectData = getProjects(locale)[id];
    if (!projectData) notFound();
    const { common } = getDictionary(locale);

    return (
        <>
            <HeaderOne />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <PortfolioDetailsThree locale={locale} project={projectData} />
                    </main>
                </div>
            </div>
            <JsonLd graph={[
                projectSchema(locale, projectData),
                personSchema(locale),
                breadcrumbSchema(locale, [{ name: common.projects, path: '/portfolio-details' }, { name: projectData.title, path: `/portfolio-details/${id}` }]),
            ]} />
        </>
    );
};

export default PortfolioDetailsPage;
