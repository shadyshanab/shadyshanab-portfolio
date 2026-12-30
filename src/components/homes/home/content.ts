import { getArticles, getFeatured, getProjects } from '@/data/localized';
import { getGallery } from '@/data/gallery-projects';
import type { Locale } from '@/i18n/config';

/** What the home page shows from src/data, in one language and without the long texts. */
export const homeContent = (locale: Locale) => ({
  projects: Object.values(getProjects(locale)).map(({ id, title, tag, technology, date, liveLink }) => ({ id, title, tag, technology, date, liveLink })),
  featured: getFeatured(locale),
  gallery: getGallery(locale),
  articles: getArticles(locale).map(({ slug, title, category, image, imageAlt, phones, published }) => ({ slug, title, category, image, imageAlt, phones, published })),
});

export type HomeContent = ReturnType<typeof homeContent>;
export type HomeProject = HomeContent['projects'][number];
