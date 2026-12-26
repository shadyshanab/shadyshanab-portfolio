import { allProjects } from '@/data/portfolio-data';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => Object.keys(allProjects).map((id) => ({ id }));

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
    const project = allProjects[(await params).id];
    return shareCard(project?.title ?? 'Projects', project ? `Project · ${project.technology}` : 'Projects');
}
