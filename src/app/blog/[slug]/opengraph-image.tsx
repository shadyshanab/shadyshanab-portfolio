import { articles, getArticle } from '@/data/articles';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const article = getArticle((await params).slug);
    return shareCard(article?.title ?? 'Blog', article?.category ?? 'Blog');
}
