import type { Metadata } from 'next';
import Image from 'next/image';
import HeroImage from '@/assets/img/hero/profile-picture.png';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { site, whatsappUrl } from '@/config/site';
import { getServices } from '@/data/localized';
import { servicePath } from '@/data/services';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { type LangProps, readParams } from '@/i18n/params';
import { pageMetadata, personSchema, profilePageSchema } from '@/lib/seo';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).about;
    return pageMetadata({ locale, title, description, path: '/about', type: 'profile' });
}

const AboutPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    const { about, common, site: person, social } = getDictionary(locale);

    return (
        <ContentPage locale={locale} trail={[{ name: common.about, path: '/about' }]} schema={[profilePageSchema(locale), personSchema(locale)]}>
            <div className={s.intro}>
                <div>
                    <h1 className={s.heading}>{about.title}</h1>
                    <p className={base.tagline}>{about.intro}</p>
                    <div className={s.actions}>
                        <a href={site.linkedin} target="_blank" rel="me noopener">{about.linkedin}</a>
                        <a href={site.github} target="_blank" rel="me noopener">{about.github}</a>
                        <Link href="/contact">{about.contact}</Link>
                        <a href={whatsappUrl(social.whatsappMessage)} target="_blank" rel="noopener">{about.whatsapp}</a>
                        <a href={site.cv}>{about.cv}</a>
                    </div>
                </div>
                <div className={s.portrait}>
                    <Image src={HeroImage} alt={person.portraitAlt} sizes="(max-width: 767px) 90vw, 360px" preload />
                </div>
            </div>

            <section className={base.section}>
                <h2 className={base.heading}>{about.services}</h2>
                <div className={base.grid}>
                    {getServices(locale).map((service) => (
                        <div key={service.slug} className={base.item}>
                            <h3><Link href={servicePath(service.slug)}>{service.name}</Link></h3>
                            <p>{service.intro}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{about.historyTitle}</h2>
                <div className={base.grid}>
                    {about.history.map((item) => (
                        <div key={item.title} className={base.item}>
                            <h3>{item.title}</h3>
                            <p>{item.time}</p>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={base.section}>
                <h2 className={base.heading}>{about.work}</h2>
                <ProjectCards locale={locale} ids={['meetntrain', 'alsaad-keys', 'lycee-balzak-erp', 'kemet']} />
            </section>
        </ContentPage>
    );
};

export default AboutPage;
