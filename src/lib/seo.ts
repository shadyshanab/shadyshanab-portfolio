import type { Metadata } from 'next';
import { absolute, site } from '@/config/site';
import { defaultLocale, type Locale, localeInfo, localePath, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import type { ProjectData } from '@/types/project';

interface PageSeo {
    locale: Locale;
    /** Without the name: the layout template adds "| Shady Shanab". */
    title: string;
    description: string;
    /** Without the language: /about */
    path: string;
    type?: 'website' | 'article' | 'profile';
    /** Folder whose opengraph-image.tsx draws the share card; the site card when omitted. */
    imageFrom?: string;
    published?: string;
}

/** One page in every language, for hreflang. English is what other languages get. */
export const languageUrls = (path: string) => ({
    ...Object.fromEntries(locales.map((locale) => [locale, absolute(localePath(locale, path))])),
    'x-default': absolute(localePath(defaultLocale, path)),
});

/** Title, description, canonical, translations and share card for one page. */
export function pageMetadata({ locale, title, description, path, type = 'website', imageFrom = '', published }: PageSeo): Metadata {
    const url = localePath(locale, path);
    const image = { url: localePath(locale, `${imageFrom}/opengraph-image`), width: 1200, height: 630, alt: title };
    const shared = {
        title,
        description,
        url,
        siteName: getDictionary(locale).site.name,
        locale: localeInfo[locale].og,
        alternateLocale: locales.filter((other) => other !== locale).map((other) => localeInfo[other].og),
        images: [image],
    };
    return {
        title,
        description,
        alternates: { canonical: url, languages: languageUrls(path) },
        openGraph: type === 'article'
            ? { ...shared, type, publishedTime: published, authors: [absolute(localePath(locale, '/about'))] }
            : { ...shared, type },
        twitter: { card: 'summary_large_image', title, description, images: [image] },
    };
}

/** Cuts a long description at a word, at the length search results show. */
export function summarize(text: string, max = 155) {
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1).replace(/[\s,.;:،؛]+\S*$/, '')}…`;
}

// Structured data. Every page points at the same person through this id, in both languages,
// and the person points at LinkedIn, GitHub and the Google Business Profile, so search engines can join the profiles.
const personId = `${site.url}/#person`;
const websiteId = (locale: Locale) => `${absolute(localePath(locale, '/'))}#website`;
const personRef = { '@id': personId };

export const personSchema = (locale: Locale) => {
    const { site: text } = getDictionary(locale);
    const { alternateName } = text;
    return {
        '@type': 'Person',
        '@id': personId,
        name: text.name,
        alternateName: alternateName.length === 1 ? alternateName[0] : alternateName,
        url: site.url,
        image: absolute(site.photo),
        jobTitle: text.jobTitle,
        hasOccupation: text.occupations.map((name) => ({
            '@type': 'Occupation',
            name,
            occupationLocation: [{ '@type': 'City', name: text.city }, { '@type': 'Country', name: text.areas[0] }],
        })),
        description: text.description,
        email: `mailto:${site.email}`,
        sameAs: [site.linkedin, site.github, site.googleBusiness],
        address: { '@type': 'PostalAddress', addressLocality: text.city, addressCountry: 'EG' },
        worksFor: { '@type': 'Organization', name: 'MeetnTrain', url: 'https://www.meetntrain.com/' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: text.university },
        knowsAbout: [...text.knowsAbout, 'Next.js', 'React', 'React Native', 'TypeScript', 'WordPress'],
        knowsLanguage: [...locales],
    };
};

export const websiteSchema = (locale: Locale) => {
    const { site: text } = getDictionary(locale);
    return {
        '@type': 'WebSite',
        '@id': websiteId(locale),
        url: absolute(localePath(locale, '/')),
        name: text.name,
        description: text.description,
        inLanguage: locale,
        publisher: personRef,
    };
};

export const profilePageSchema = (locale: Locale) => {
    const url = absolute(localePath(locale, '/about'));
    return {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: getDictionary(locale).about.title,
        inLanguage: locale,
        isPartOf: { '@id': websiteId(locale) },
        mainEntity: personRef,
    };
};

export const breadcrumbSchema = (locale: Locale, trail: { name: string; path: string }[]) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: getDictionary(locale).common.home, path: '/' }, ...trail].map(({ name, path }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: absolute(localePath(locale, path)),
    })),
});

export const serviceSchema = (locale: Locale, service: { name: string; description: string; path: string }) => ({
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: absolute(localePath(locale, service.path)),
    provider: personRef,
    areaServed: getDictionary(locale).site.areas,
});

export const projectSchema = (locale: Locale, project: ProjectData) => ({
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: absolute(localePath(locale, `/portfolio-details/${project.id}`)),
    image: project.images.slice(0, 3).map(absolute),
    keywords: [project.technology, ...project.services].join(getDictionary(locale).common.listComma),
    inLanguage: locale,
    creator: personRef,
    ...(project.liveLink !== '#' && { sameAs: project.liveLink }),
});

export const articleSchema = (locale: Locale, article: { title: string; description: string; path: string; published: string; updated?: string; image: string }) => {
    const url = absolute(localePath(locale, article.path));
    return {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.description,
        url,
        mainEntityOfPage: url,
        datePublished: article.published,
        dateModified: article.updated ?? article.published,
        image: absolute(article.image),
        inLanguage: locale,
        author: { '@type': 'Person', '@id': personId, name: getDictionary(locale).site.name, url: absolute(localePath(locale, '/about')) },
        publisher: personRef,
    };
};
