import { getService, services } from '@/data/services';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const service = getService((await params).slug);
    return shareCard(service?.heading ?? 'Services', 'Services');
}
