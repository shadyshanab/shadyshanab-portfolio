import { getDictionary } from '@/i18n/dictionaries';
import { inEveryLanguage, type LangProps, readParams } from '@/i18n/params';
import { ogSize, shareCard } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';

export const generateStaticParams = () => inEveryLanguage([{}]);

export default async function Image({ params }: LangProps) {
    const { locale } = await readParams(params);
    const { ogTitle, ogLabel } = getDictionary(locale).home;
    return shareCard(locale, ogTitle, ogLabel);
}
