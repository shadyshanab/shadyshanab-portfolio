import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContentPage, { base, s } from '@/components/seo/ContentPage';
import { site } from '@/config/site';
import { articlePath, articles, formatDate, getArticle } from '@/data/articles';
import { getService, servicePath } from '@/data/services';
import { articleSchema, pageMetadata, personSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const article = getArticle((await params).slug);
    if (!article) return {};
    const { title, description, published } = article;
    const path = articlePath(article.slug);
    return pageMetadata({ title, description, path, type: 'article', published, imageFrom: path });
}

export default async function ArticlePage({ params }: Props) {
    const article = getArticle((await params).slug);
    if (!article) notFound();
    const path = articlePath(article.slug);
    const service = getService(article.service);

    return (
        <ContentPage
            trail={[{ name: 'Blog', path: '/blog' }, { name: article.title, path }]}
            schema={[articleSchema({ ...article, path }), personSchema]}
        >
            <article>
                <h1 className={s.heading}>{article.title}</h1>
                <span className={s.meta}>
                    By <Link href="/about" rel="author">{site.name}</Link> · <time dateTime={article.published}>{formatDate(article.published)}</time>
                </span>
                <p className={base.tagline}>{article.intro}</p>
                <div className={`${s.shot} ${s.cover}`}>
                    <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 960px) 100vw, 960px" preload />
                </div>
                <div className={s.prose}>
                    {article.sections.map(({ heading, paragraphs, list }) => (
                        <section key={heading}>
                            <h2>{heading}</h2>
                            {paragraphs?.map((text) => <p key={text}>{text}</p>)}
                            {list && <ul>{list.map((text) => <li key={text}>{text}</li>)}</ul>}
                        </section>
                    ))}
                </div>
            </article>
            <section className={base.section}>
                <h2 className={base.heading}>Need help with this?</h2>
                <div className={s.actions}>
                    {service && <Link href={servicePath(service.slug)}>{service.name}</Link>}
                    <Link href="/contact">Discuss your project</Link>
                    <a href={site.linkedin} target="_blank" rel="me noopener">Follow me on LinkedIn</a>
                </div>
            </section>
        </ContentPage>
    );
}
