import { articles } from '@/data/articles';
import { getArticle } from '@/data/localized';
import { getDictionary } from '@/i18n/dictionaries';
import { inEveryLanguage, readParams } from '@/i18n/params';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => inEveryLanguage(articles.map(({ slug }) => ({ slug })));

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
    const { locale, slug } = await readParams(params);
    const article = getArticle(locale, slug);
    const { blog } = getDictionary(locale).common;
    return shareCard(locale, article?.title ?? blog, article?.category ?? blog);
}
