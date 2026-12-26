import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { site } from '@/config/site';
import { articlePath, articles } from '@/data/articles';
import { getService, servicePath, services } from '@/data/services';
import { pageMetadata, personSchema, serviceSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const service = getService((await params).slug);
    if (!service) return {};
    const path = servicePath(service.slug);
    return pageMetadata({ title: service.title, description: service.metaDescription, path, imageFrom: path });
}

export default async function ServicePage({ params }: Props) {
    const service = getService((await params).slug);
    if (!service) notFound();
    const path = servicePath(service.slug);
    const reading = articles.filter((article) => article.service === service.slug);

    return (
        <ContentPage
            trail={[{ name: service.name, path }]}
            schema={[serviceSchema({ name: service.name, description: service.metaDescription, path }), personSchema]}
        >
            <h1 className={s.heading}>{service.heading}</h1>
            <p className={base.tagline}>{service.intro}</p>
            <div className={s.actions}>
                <Link href="/contact">Discuss your project</Link>
                <a href={site.linkedin} target="_blank" rel="me noopener">Shady Shanab on LinkedIn</a>
            </div>

            <section className={base.section}>
                <h2 className={base.heading}>What I can do for you</h2>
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
                <h2 className={base.heading}>{service.name} projects</h2>
                <p className={base.tagline}>{service.proof}</p>
                <ProjectCards ids={service.projects} />
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>Tools I use</h2>
                <ul className={base.stack}>
                    {service.stack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>Common questions</h2>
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
                <h2 className={base.heading}>Related pages</h2>
                <div className={s.actions}>
                    {services.filter(({ slug }) => slug !== service.slug).map(({ slug, name }) => (
                        <Link key={slug} href={servicePath(slug)}>{name}</Link>
                    ))}
                    {reading.map(({ slug, title }) => <Link key={slug} href={articlePath(slug)}>{title}</Link>)}
                    <Link href="/about">About me</Link>
                </div>
            </section>
        </ContentPage>
    );
}
