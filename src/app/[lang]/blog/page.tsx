import type { Metadata } from 'next';
import Image from 'next/image';
import ContentPage, { base, s } from '@/components/seo/ContentPage';
import PhoneScreens from '@/components/seo/PhoneScreens';
import { articlePath } from '@/data/articles';
import { getArticles } from '@/data/localized';
import { formatDate } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { type LangProps, readParams } from '@/i18n/params';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).blog;
    return pageMetadata({ locale, title, description, path: '/blog' });
}

const BlogPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    const { blog, common } = getDictionary(locale);

    return (
        <ContentPage locale={locale} trail={[{ name: common.blog, path: '/blog' }]}>
            <h1 className={s.heading}>{blog.title}</h1>
            <p className={base.tagline}>{blog.intro}</p>
            <section className={base.section}>
                <div className={base.grid}>
                    {getArticles(locale).map((article) => (
                        <Link key={article.slug} href={articlePath(article.slug)} className={base.related}>
                            {article.phones ? (
                                <PhoneScreens {...article.phones} alt={article.imageAlt} sizes="(max-width: 767px) 28vw, 180px" />
                            ) : (
                                <span className={s.shot}>
                                    <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 767px) 100vw, 660px" />
                                </span>
                            )}
                            <h2 className={s.cardTitle}>{article.title}</h2>
                            <p><bdi>{article.category}</bdi> · <time dateTime={article.published}>{formatDate(locale, article.published)}</time></p>
                        </Link>
                    ))}
                </div>
            </section>
        </ContentPage>
    );
};

export default BlogPage;
