import { MetadataRoute } from 'next'
import { absolute, site } from '@/config/site'
import { articlePath, articles } from '@/data/articles'
import { allProjects } from '@/data/portfolio-data'
import { servicePath, services, servicesPath } from '@/data/services'
import { localePath, locales } from '@/i18n/config'
import { languageUrls } from '@/lib/seo'

type Page = { path: string; images?: string[]; lastModified?: string }

/** When the texts of the service pages last changed; update it with them. */
const servicesUpdated = '2026-12-30'

// No lastModified on pages without a real date: search engines stop trusting made-up ones.
const pages: Page[] = [
  { path: '/', images: [absolute(site.photo)] },
  { path: '/about' },
  { path: servicesPath, lastModified: servicesUpdated },
  ...services.map(({ slug }) => ({ path: servicePath(slug), lastModified: servicesUpdated })),
  { path: '/portfolio-details' },
  ...Object.values(allProjects).map(({ id, images }) => ({
    path: `/portfolio-details/${id}`,
    images: images.map(absolute),
  })),
  { path: '/blog' },
  ...articles.map(({ slug, published, updated }) => ({ path: articlePath(slug), lastModified: updated ?? published })),
  { path: '/contact' },
  { path: '/privacy' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, ...rest }) =>
    locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      ...rest,
      alternates: { languages: languageUrls(path) },
    })),
  )
}
