import type { Metadata } from 'next';
import ConsentChoice from '@/components/analytics/ConsentChoice';
import ContentPage, { base, s } from '@/components/seo/ContentPage';
import { site } from '@/config/site';
import { formatDate } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { type LangProps, readParams } from '@/i18n/params';
import { pageMetadata } from '@/lib/seo';

/** Update it together with the texts. */
const updated = '2026-12-31';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { title, metaDescription: description } = getDictionary(locale).privacy;
    return pageMetadata({ locale, title, description, path: '/privacy' });
}

const PrivacyPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    const { privacy } = getDictionary(locale);

    return (
        <ContentPage locale={locale} trail={[{ name: privacy.title, path: '/privacy' }]}>
            <h1 className={s.heading}>{privacy.title}</h1>
            <p className={base.tagline}>{privacy.intro}</p>
            <span className={s.meta}>{privacy.updated} <time dateTime={updated}>{formatDate(locale, updated)}</time></span>
            <div className={s.prose}>
                {privacy.sections.map(({ title, text }) => (
                    <section key={title}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </section>
                ))}
                <section>
                    <h2>{privacy.choice}</h2>
                    <ConsentChoice />
                </section>
                <section>
                    <h2>{privacy.questions}</h2>
                    <p><a href={`mailto:${site.email}`}><bdi>{site.email}</bdi></a></p>
                </section>
            </div>
        </ContentPage>
    );
};

export default PrivacyPage;
