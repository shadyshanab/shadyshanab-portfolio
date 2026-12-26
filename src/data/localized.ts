/**
 * The content of the site in one language, for server components: pages pass what the
 * browser needs down as props, so visitors only download their own language.
 */
import type { Locale } from '@/i18n/config';
import { sameShape } from '@/i18n/sameShape';
import type { CaseStudy, ProjectData } from '@/types/project';
import { articlesAr } from './ar/articles';
import { type CaseStudyText, projectsAr } from './ar/projects';
import { servicesAr } from './ar/services';
import { type Article, articles } from './articles';
import { type FeaturedProject, featuredProjects } from './featured-projects';
import { allProjects } from './portfolio-data';
import { type Service, services } from './services';

function arabicCaseStudy(id: string, original: CaseStudy, text?: CaseStudyText): CaseStudy {
    if (!text) throw new Error(`The case study of ${id} has no Arabic texts`);
    // Compared with the Arabic texts themselves, so nothing falls back to English unnoticed.
    sameShape(
        {
            ...original,
            stats: original.stats.map(({ label }) => label),
            screens: original.screens.map(({ title, caption }) => ({ title, caption })),
            related: original.related?.map((item) => ({ title: item.title, text: item.text })),
        },
        { ...text, stack: text.stack ?? original.stack },
        id,
    );
    const { stats, screens, related, ...rest } = text;
    return {
        ...original,
        ...rest,
        stats: original.stats.map((stat, i) => ({ ...stat, label: stats[i] })),
        screens: original.screens.map((screen, i) => ({ ...screen, ...screens[i] })),
        related: original.related?.map((item, i) => ({ ...item, ...related?.[i] })),
    };
}

function arabicProject(project: ProjectData): ProjectData {
    const text = projectsAr[project.id];
    if (!text) throw new Error(`The project ${project.id} has no Arabic texts`);
    const { statement, caseStudy, date = project.date, ...rest } = text;
    sameShape(project.services, rest.services, `${project.id}.services`);
    return {
        ...project,
        ...rest,
        date,
        ...(project.caseStudy && { caseStudy: arabicCaseStudy(project.id, project.caseStudy, caseStudy) }),
    };
}

const arabic = {
    projects: Object.fromEntries(Object.entries(allProjects).map(([id, project]) => [id, arabicProject(project)])),
    services: services.map((service): Service => ({ ...service, ...servicesAr[service.slug] })),
    articles: articles.map((article): Article => ({ ...article, ...articlesAr[article.slug] })),
    featured: featuredProjects.map((item): FeaturedProject => {
        const statement = projectsAr[item.id].statement;
        if (!statement) throw new Error(`The featured project ${item.id} has no Arabic statement`);
        return { ...item, statement };
    }),
};
services.forEach((service) => sameShape({ ...service, slug: '', projects: [] }, { ...servicesAr[service.slug], slug: '', projects: [] }, service.slug));
articles.forEach(({ slug, sections, title, intro }) => sameShape({ sections, title, intro }, articlesAr[slug], slug));

export const getProjects = (locale: Locale) => (locale === 'ar' ? arabic.projects : allProjects);
export const getServices = (locale: Locale) => (locale === 'ar' ? arabic.services : services);
export const getArticles = (locale: Locale) => (locale === 'ar' ? arabic.articles : articles);
export const getFeatured = (locale: Locale) => (locale === 'ar' ? arabic.featured : featuredProjects);

export const getService = (locale: Locale, slug: string) => getServices(locale).find((service) => service.slug === slug);
export const getArticle = (locale: Locale, slug: string) => getArticles(locale).find((article) => article.slug === slug);
