import type { Metadata } from 'next';
import { absolute, site } from '@/config/site';
import type { ProjectData } from '@/types/project';

interface PageSeo {
    /** Without the name: the layout template adds "| Shady Shanab". */
    title: string;
    description: string;
    path: string;
    type?: 'website' | 'article' | 'profile';
    /** Folder whose opengraph-image.tsx draws the share card; the site card when omitted. */
    imageFrom?: string;
    published?: string;
}

/** Title, description, canonical and share card for one page. */
export function pageMetadata({ title, description, path, type = 'website', imageFrom = '', published }: PageSeo): Metadata {
    const image = { url: `${imageFrom}/opengraph-image`, width: 1200, height: 630, alt: title };
    const shared = { title, description, url: path, siteName: site.name, locale: 'en_US', images: [image] };
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: type === 'article'
            ? { ...shared, type, publishedTime: published, authors: [absolute('/about')] }
            : { ...shared, type },
        twitter: { card: 'summary_large_image', title, description, images: [image] },
    };
}

/** Cuts a long description at a word, at the length search results show. */
export function summarize(text: string, max = 155) {
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, '')}…`;
}

// Structured data. Every page points at the same person through this id, and the
// person points at LinkedIn and GitHub, so search engines can join the profiles.
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;
const personRef = { '@id': personId };

export const personSchema = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    image: absolute(site.photo),
    jobTitle: site.jobTitle,
    description: site.description,
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin, site.github],
    address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
    worksFor: { '@type': 'Organization', name: 'MeetnTrain', url: 'https://www.meetntrain.com/' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Arab Academy for Science, Technology and Maritime Transport' },
    knowsAbout: [
        'Web development', 'Mobile app development', 'ERP systems', 'User experience design',
        'Next.js', 'React', 'React Native', 'TypeScript', 'E-commerce', 'WordPress', 'Technical SEO',
    ],
};

export const websiteSchema = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: 'en',
    publisher: personRef,
};

export const profilePageSchema = {
    '@type': 'ProfilePage',
    '@id': `${absolute('/about')}#page`,
    url: absolute('/about'),
    name: `About ${site.name}`,
    isPartOf: { '@id': websiteId },
    mainEntity: personRef,
};

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(({ name, path }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: absolute(path),
    })),
});

export const serviceSchema = (service: { name: string; description: string; path: string }) => ({
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: absolute(service.path),
    provider: personRef,
    areaServed: ['Egypt', 'United Arab Emirates', 'Worldwide'],
});

export const projectSchema = (project: ProjectData) => ({
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: absolute(`/portfolio-details/${project.id}`),
    image: project.images.slice(0, 3).map(absolute),
    keywords: [project.technology, ...project.services].join(', '),
    creator: personRef,
    ...(project.liveLink !== '#' && { sameAs: project.liveLink }),
});

export const articleSchema = (article: { title: string; description: string; path: string; published: string; image: string }) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url: absolute(article.path),
    mainEntityOfPage: absolute(article.path),
    datePublished: article.published,
    image: absolute(article.image),
    inLanguage: 'en',
    author: { '@type': 'Person', '@id': personId, name: site.name, url: absolute('/about') },
    publisher: personRef,
});
