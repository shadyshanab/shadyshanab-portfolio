import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ContentPage, { base, s } from '@/components/seo/ContentPage';
import { articlePath, articles, formatDate } from '@/data/articles';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Blog: Web, Mobile, ERP and UX Development',
    description:
        'Practical articles by Shady Shanab on Next.js, React Native, ERP systems and UX, based on real projects.',
    path: '/blog',
});

const BlogPage = () => (
    <ContentPage trail={[{ name: 'Blog', path: '/blog' }]}>
        <h1 className={s.heading}>Notes from real projects</h1>
        <p className={base.tagline}>What I learn while building websites, mobile apps and ERP systems.</p>
        <section className={base.section}>
            <div className={base.grid}>
                {articles.map((article) => (
                    <Link key={article.slug} href={articlePath(article.slug)} className={base.related}>
                        <span className={s.shot}>
                            <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 767px) 100vw, 660px" />
                        </span>
                        <h2 className={s.cardTitle}>{article.title}</h2>
                        <p>{article.category} · <time dateTime={article.published}>{formatDate(article.published)}</time></p>
                    </Link>
                ))}
            </div>
        </section>
    </ContentPage>
);

export default BlogPage;
