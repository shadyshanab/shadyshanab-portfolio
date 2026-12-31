import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ContentPage, { base, s } from '@/components/seo/ContentPage';
import ArticleText from '@/components/seo/ArticleText';
import PhoneScreens from '@/components/seo/PhoneScreens';
import { site } from '@/config/site';
import { articlePath, articles } from '@/data/articles';
import { getArticle, getService } from '@/data/localized';
import { servicePath } from '@/data/services';
import { formatDate } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { readParams } from '@/i18n/params';
import { articleSchema, pageMetadata, personSchema } from '@/lib/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await readParams(params);
    const article = getArticle(locale, slug);
    if (!article) return { title: getDictionary(locale).notFound.metaTitle };
    const { title, description, published } = article;
    const path = articlePath(article.slug);
    return pageMetadata({ locale, title, description, path, type: 'article', published, imageFrom: path });
}

export default async function ArticlePage({ params }: Props) {
    const { locale, slug } = await readParams(params);
    const article = getArticle(locale, slug);
    if (!article) notFound();
    const path = articlePath(article.slug);
    const related = [article.service, ...(article.alsoFor ?? [])].flatMap((name) => getService(locale, name) ?? []);
    const { blog, common, site: person } = getDictionary(locale);

    return (
        <ContentPage
            locale={locale}
            trail={[{ name: common.blog, path: '/blog' }, { name: article.title, path }]}
            schema={[articleSchema(locale, { ...article, path }), personSchema(locale)]}
        >
            <article>
                <h1 className={s.heading}>{article.title}</h1>
                <span className={s.meta}>
                    {blog.by} <Link href="/about" rel="author">{person.name}</Link> · <time dateTime={article.published}>{formatDate(locale, article.published)}</time>
                </span>
                <p className={base.tagline}>{article.intro}</p>
                {article.phones ? (
                    <PhoneScreens {...article.phones} alt={article.imageAlt} sizes="(max-width: 960px) 26vw, 245px" className={s.cover} preload />
                ) : (
                    <div className={`${s.shot} ${s.cover}`}>
                        <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 960px) 100vw, 960px" preload />
                    </div>
                )}
                <div className={s.prose}>
                    {article.sections.map(({ heading, paragraphs, list }) => (
                        <section key={heading}>
                            <h2>{heading}</h2>
                            {paragraphs?.map((text) => <p key={text}><ArticleText text={text} /></p>)}
                            {list && <ul>{list.map((text) => <li key={text}><ArticleText text={text} /></li>)}</ul>}
                        </section>
                    ))}
                </div>
            </article>
            <section className={base.section}>
                <h2 className={base.heading}>{blog.help}</h2>
                <div className={s.actions}>
                    {related.map((service) => <Link key={service.slug} href={servicePath(service.slug)}>{service.name}</Link>)}
                    <Link href="/contact">{common.discussProject}</Link>
                    <a href={site.linkedin} target="_blank" rel="me noopener">{blog.follow}</a>
                </div>
            </section>
        </ContentPage>
    );
}
