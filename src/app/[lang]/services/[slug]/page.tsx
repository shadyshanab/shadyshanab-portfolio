import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { site } from '@/config/site';
import { articlePath } from '@/data/articles';
import { getArticles, getService, getServices } from '@/data/localized';
import { servicePath, services, servicesPath } from '@/data/services';
import { fill } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { readParams } from '@/i18n/params';
import { pageMetadata, personSchema, serviceSchema } from '@/lib/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await readParams(params);
    const service = getService(locale, slug);
    if (!service) return { title: getDictionary(locale).notFound.metaTitle };
    const path = servicePath(service.slug);
    return pageMetadata({ locale, title: service.title, description: service.metaDescription, path, imageFrom: path });
}

export default async function ServicePage({ params }: Props) {
    const { locale, slug } = await readParams(params);
    const service = getService(locale, slug);
    if (!service) notFound();
    const path = servicePath(service.slug);
    const { common, service: t } = getDictionary(locale);
    const reading = getArticles(locale).filter((article) => [article.service, ...(article.alsoFor ?? [])].includes(service.slug));

    return (
        <ContentPage
            locale={locale}
            trail={[{ name: common.services, path: servicesPath }, { name: service.name, path }]}
            schema={[serviceSchema(locale, { name: service.name, description: service.metaDescription, path }), personSchema(locale)]}
        >
            <h1 className={s.heading}>{service.heading}</h1>
            <p className={base.tagline}>{service.intro}</p>
            <div className={s.actions}>
                <Link href="/contact">{common.discussProject}</Link>
                <a href={site.linkedin} target="_blank" rel="me noopener">{t.linkedin}</a>
            </div>

            <section className={base.section}>
                <h2 className={base.heading}>{t.does}</h2>
                <div className={base.grid}>
                    {service.does.map((item) => (
                        <div key={item.title} className={base.item}>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{fill(t.projects, { name: service.name })}</h2>
                <p className={base.tagline}>{service.proof}</p>
                <ProjectCards locale={locale} ids={service.projects} />
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{t.tools}</h2>
                <ul className={base.stack}>
                    {service.stack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{t.questions}</h2>
                <div className={base.grid}>
                    {service.questions.map(({ question, answer }) => (
                        <div key={question} className={base.item}>
                            <h3>{question}</h3>
                            <p>{answer}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{t.related}</h2>
                <div className={s.actions}>
                    {getServices(locale).filter((other) => other.slug !== service.slug).map(({ slug, name }) => (
                        <Link key={slug} href={servicePath(slug)}>{name}</Link>
                    ))}
                    {reading.map(({ slug, title }) => <Link key={slug} href={articlePath(slug)}>{title}</Link>)}
                    <Link href="/about">{t.about}</Link>
                </div>
            </section>
        </ContentPage>
    );
}
