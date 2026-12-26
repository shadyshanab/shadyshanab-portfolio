import { getProjects } from '@/data/localized';
import { allProjects } from '@/data/portfolio-data';
import { getDictionary } from '@/i18n/dictionaries';
import { inEveryLanguage, readParams } from '@/i18n/params';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => inEveryLanguage(Object.keys(allProjects).map((id) => ({ id })));

export default async function Image({ params }: { params: Promise<{ lang: string; id: string }> }) {
    const { locale, id } = await readParams(params);
    const project = getProjects(locale)[id];
    const { projects, project: label } = getDictionary(locale).common;
    return shareCard(locale, project?.title ?? projects, project ? `${label} · ${project.technology}` : projects);
}
