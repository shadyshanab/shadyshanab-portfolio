import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '@/config/site';
import { type Locale, localeInfo } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { displayWords } from './arabicText';

export const ogSize = { width: 1200, height: 630 };

const Line = ({ text, rtl, size }: { text: string; rtl: boolean; size: number }) =>
    rtl ? (
        <div style={{ display: 'flex', flexDirection: 'row-reverse', flexWrap: 'wrap', columnGap: size * 0.26, fontSize: size, lineHeight: 1.4 }}>
            {displayWords(text).map((word, i) => <span key={i}>{word}</span>)}
        </div>
    ) : (
        <div style={{ fontSize: size, lineHeight: 1.12, letterSpacing: '-0.03em' }}>{text}</div>
    );

/** The card LinkedIn, WhatsApp and others show when a page is shared. */
export async function shareCard(locale: Locale, title: string, label: string) {
    const rtl = localeInfo[locale].dir === 'rtl';
    const photo = await readFile(join(process.cwd(), 'public', site.photo), 'base64');
    const fonts = rtl
        ? [{ name: 'Plex', data: await readFile(join(process.cwd(), 'src/assets/fonts/IBMPlexSansArabic-Medium.ttf')), weight: 500 as const }]
        : undefined;
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: rtl ? 'flex-end' : 'flex-start', background: '#304424', color: '#fff' }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 760, padding: rtl ? '56px 72px 56px 0' : '64px 0 64px 72px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', color: '#bce70e' }}>
                        {rtl ? <Line rtl text={label} size={30} /> : <div style={{ fontSize: 30 }}>{label}</div>}
                    </div>
                    <Line rtl={rtl} text={title} size={title.length > 45 ? 60 : 74} />
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: rtl ? 'flex-end' : 'stretch', fontSize: 28 }}>
                        {rtl ? <Line rtl text={getDictionary(locale).site.name} size={28} /> : <span>{getDictionary(locale).site.name}</span>}
                        <span style={{ opacity: 0.75 }}>{new URL(site.url).host}</span>
                    </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/png;base64,${photo}`} alt="" width={440} height={441} style={{ position: 'absolute', bottom: 0, ...(rtl ? { left: 0 } : { right: 0 }) }} />
            </div>
        ),
        { ...ogSize, fonts },
    );
}
