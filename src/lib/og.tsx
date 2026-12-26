import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '@/config/site';

export const ogSize = { width: 1200, height: 630 };

/** The card LinkedIn, WhatsApp and others show when a page is shared. */
export async function shareCard(title: string, label: string) {
    const photo = await readFile(join(process.cwd(), 'public', site.photo), 'base64');
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', background: '#304424', color: '#fff' }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 760, padding: '64px 0 64px 72px' }}>
                    <div style={{ fontSize: 30, color: '#bce70e' }}>{label}</div>
                    <div style={{ fontSize: title.length > 45 ? 60 : 74, lineHeight: 1.12, letterSpacing: '-0.03em' }}>{title}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: 28 }}>
                        <span>{site.name}</span>
                        <span style={{ opacity: 0.75 }}>{new URL(site.url).host}</span>
                    </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/png;base64,${photo}`} alt="" width={440} height={441} style={{ position: 'absolute', right: 0, bottom: 0 }} />
            </div>
        ),
        ogSize,
    );
}
