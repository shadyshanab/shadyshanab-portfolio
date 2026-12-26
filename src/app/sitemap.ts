import { MetadataRoute } from 'next'
import { absolute, site } from '@/config/site'
import { articlePath, articles } from '@/data/articles'
import { allProjects } from '@/data/portfolio-data'
import { servicePath, services } from '@/data/services'

// No lastModified on pages without a real date: search engines stop trusting made-up ones.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, images: [absolute(site.photo)] },
    { url: absolute('/about') },
    ...services.map(({ slug }) => ({ url: absolute(servicePath(slug)) })),
    ...Object.values(allProjects).map(({ id, images }) => ({
      url: absolute(`/portfolio-details/${id}`),
      images: images.map(absolute),
    })),
    { url: absolute('/blog') },
    ...articles.map(({ slug, published }) => ({ url: absolute(articlePath(slug)), lastModified: published })),
    { url: absolute('/contact') },
  ]
}
