import type { Metadata } from 'next';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { getProjects } from '@/data/localized';
import { servicesPath } from '@/data/services';
import { getDictionary } from '@/i18n/dictionaries';
import Link from '@/i18n/LocaleLink';
import { type LangProps, readParams } from '@/i18n/params';
import { pageMetadata, personSchema } from '@/lib/seo';

const path = '/portfolio-details';

/** Tagged as websites, but listed in a section of their own. */
const erpProjects = ['lycee-balzak-erp', 'standard-erp', 'hr', 'inventory-management-system', 'jewelry'];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).projectsPage;
    return pageMetadata({ locale, title, description, path });
}

const ProjectsPage = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    const { common, projectsPage: t } = getDictionary(locale);
    const projects = Object.values(getProjects(locale));

    return (
        <ContentPage locale={locale} trail={[{ name: common.projects, path }]} schema={[personSchema(locale)]}>
            <h1 className={s.heading}>{t.title}</h1>
            <p className={base.tagline}>{t.intro}</p>
            <div className={s.actions}>
                <Link href="/contact">{common.discussProject}</Link>
                <Link href={servicesPath}>{common.services}</Link>
            </div>

            {Object.entries(t.groups).map(([group, name]) => (
                <section key={group} className={base.section}>
                    <h2 className={base.heading}>{name}</h2>
                    <ProjectCards locale={locale} ids={projects.filter(({ id, tag }) => (erpProjects.includes(id) ? 'erp' : tag) === group).map(({ id }) => id)} />
                </section>
            ))}
        </ContentPage>
    );
};

export default ProjectsPage;
