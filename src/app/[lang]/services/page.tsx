import type { Metadata } from 'next';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { getServices } from '@/data/localized';
import { servicePath, servicesPath } from '@/data/services';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { type LangProps, readParams } from '@/i18n/params';
import { pageMetadata, personSchema } from '@/lib/seo';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).servicesPage;
    return pageMetadata({ locale, title, description, path: servicesPath });
}

const ServicesPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    const { common, servicesPage: t } = getDictionary(locale);

    return (
        <ContentPage locale={locale} trail={[{ name: common.services, path: servicesPath }]} schema={[personSchema(locale)]}>
            <h1 className={s.heading}>{t.title}</h1>
            <p className={base.tagline}>{t.intro}</p>
            <div className={s.actions}>
                <Link href="/contact">{common.discussProject}</Link>
                <Link href="/portfolio-details">{t.allProjects}</Link>
            </div>

            <section className={base.section}>
                <div className={base.grid}>
                    {getServices(locale).map((service) => (
                        <div key={service.slug} className={base.item}>
                            <h2 className={s.cardTitle}><Link href={servicePath(service.slug)}>{service.heading}</Link></h2>
                            <p>{service.intro}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{t.work}</h2>
                <ProjectCards locale={locale} ids={['meetntrain', 'alsaad-keys', 'lycee-balzak-erp', 'kemet']} />
            </section>
        </ContentPage>
    );
};

export default ServicesPage;
