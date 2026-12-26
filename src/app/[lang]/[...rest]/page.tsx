import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/i18n/dictionaries';
import { type LangProps, readParams } from '@/i18n/params';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    return { title: getDictionary(locale).notFound.metaTitle, robots: { index: false, follow: true } };
}

/** Every address without a page of its own, so the 404 page appears in the right language. */
export default function UnknownPage() {
    notFound();
}
