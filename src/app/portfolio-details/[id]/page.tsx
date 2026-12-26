// src/app/portfolio-details/[id]/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeaderOne from '@/layouts/headers/HeaderOne';
import { allProjects } from '@/data/portfolio-data';
import PortfolioDetailsThree from '@/components/portfolio-details-3';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, pageMetadata, personSchema, projectSchema, summarize } from '@/lib/seo';

export const dynamicParams = false;

export async function generateStaticParams() {
    return Object.keys(allProjects).map((id) => ({ id }));
}

type PageProps = { params: Promise<{ id: string }> };

// Dynamic metadata per project for rich SEO and social previews
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    const project = allProjects[id];
    if (!project) return {};

    const path = `/portfolio-details/${id}`;
    const kind = project.tag === 'mobile app' ? 'Mobile App' : 'Project';
    return pageMetadata({
        title: `${project.title}: ${project.technology} ${kind}`,
        description: summarize(project.description),
        path,
        imageFrom: path,
    });
}

const PortfolioDetailsPage = async ({ params }: PageProps) => {
    const { id } = await params;
    const projectData = allProjects[id];
    if (!projectData) notFound();

    return (
        <>
            <HeaderOne />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <PortfolioDetailsThree project={projectData} />
                    </main>
                </div>
            </div>
            <JsonLd graph={[
                projectSchema(projectData),
                personSchema,
                breadcrumbSchema([{ name: projectData.title, path: `/portfolio-details/${id}` }]),
            ]} />
        </>
    );
};

export default PortfolioDetailsPage;
