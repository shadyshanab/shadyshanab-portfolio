import { getService } from '@/data/localized';
import { services } from '@/data/services';
import { getDictionary } from '@/i18n/dictionaries';
import { inEveryLanguage, readParams } from '@/i18n/params';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => inEveryLanguage(services.map(({ slug }) => ({ slug })));

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
    const { locale, slug } = await readParams(params);
    const label = getDictionary(locale).common.services;
    return shareCard(locale, getService(locale, slug)?.heading ?? label, label);
}
