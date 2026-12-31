import { site } from '@/config/site';

/**
 * Google Analytics. Visitors in Europe and the UK are asked first (api/consent); for others
 * it is on until they turn it off on the privacy page. It answers which platform brings
 * people, and which of them write. Clicks to WhatsApp and CV downloads are recorded by
 * "Enhanced measurement", which is a setting in Google Analytics.
 */
export type Consent = 'granted' | 'denied';

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

const KEY = 'analytics_consent';
const listeners = new Set<() => void>();
// Used when the browser blocks storage, so the banner still closes.
let chosen: Consent | null = null;
/** Whether this visitor has to be asked; null until the server answers. */
let ask: boolean | null = null;
let landing = '';
let started = false;

/** The visitor's choice, or what applies without one: null means "ask", 'unknown' means "wait". */
export function readConsent(): Consent | null | 'unknown' {
    try {
        const saved = localStorage.getItem(KEY);
        if (saved === 'granted' || saved === 'denied') return saved;
    } catch { }
    if (chosen) return chosen;
    if (ask === null) return 'unknown';
    return ask ? null : 'granted';
}

/** Finds out whether to ask, for visitors who have not chosen. When in doubt, ask. */
export async function checkRegion() {
    if (readConsent() !== 'unknown') return;
    try {
        const response = await fetch('/api/consent', { signal: AbortSignal.timeout(5000) });
        ask = !response.ok || (await response.json()).ask !== false;
    } catch {
        ask = true;
    }
    listeners.forEach((listener) => listener());
}

export function saveConsent(consent: Consent) {
    chosen = consent;
    try { localStorage.setItem(KEY, consent); } catch { }
    if (consent === 'denied') removeCookies();
    listeners.forEach((listener) => listener());
}

export function onConsentChange(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

/** Keeps the first address, whose utm_source would be lost if the visitor agrees on a later page. */
export function rememberLanding() {
    landing ||= window.location.href;
}

/** Previews and local runs stay out of the reports. */
export const isLiveSite = () => window.location.host === new URL(site.url).host;

/** Google's own switch: while it is true, nothing is sent. */
export function setAnalyticsEnabled(enabled: boolean) {
    (window as unknown as Record<string, boolean>)[`ga-disable-${site.googleAnalytics}`] = !enabled;
}

export function startAnalytics() {
    if (started) return;
    started = true;
    // Google sends its first page view before it reads any settings, with the current address.
    // So the tags of the first address (utm_source, gclid) have to be back in it by then.
    const { search } = new URL(landing || window.location.href);
    if (search && !window.location.search) window.history.replaceState(null, '', search + window.location.hash);
    const dataLayer = (window.dataLayer ||= []);
    // Google's script reads the `arguments` object; it ignores plain arrays.
    window.gtag = function () { dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', site.googleAnalytics);
}

/** A message was sent through the contact form. */
export function trackLead(language: string) {
    if (readConsent() === 'granted') window.gtag?.('event', 'generate_lead', { method: 'contact_form', language });
}

function removeCookies() {
    const parts = window.location.hostname.split('.');
    const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`);
    document.cookie.split('; ').map((cookie) => cookie.split('=')[0]).filter((name) => /^_ga(_|$)/.test(name)).forEach((name) => {
        ['', ...domains].forEach((domain) => { document.cookie = `${name}=; max-age=0; path=/${domain}`; });
    });
}
