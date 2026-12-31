// Order matters: later files override earlier ones.
import "wowjs/css/base.css";
import "../../../public/assets/css/custom-animation.css";
import "../../../public/assets/css/font-awesome-pro.css";
import "../../../public/assets/css/fullpage.css";
import "../../../public/assets/css/hover-reveal.css";
import "../../../public/assets/css/nice-select.css";
import "../../../public/assets/css/pagepiling.css";
import "../../../public/assets/css/animate.css";
import "react-modal-video/css/modal-video.css";
import "slick-carousel/slick/slick.css";
import "swiper/css/bundle";
import "../../../public/assets/css/bootstrap.css";
import "../../../public/assets/css/spacing.css";
import "../../../public/assets/scss/main.scss";
import "../../../public/assets/scss/rtl.scss";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import ThemeProvider from "@/components/provider/ThemeProvider";
import type { Metadata, Viewport } from "next";
import React from "react";
import { Analytics } from "@vercel/analytics/next";
import { absolute, site } from "@/config/site";
import { getServices } from "@/data/localized";
import { localeInfo, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import I18nProvider from "@/i18n/I18nProvider";
import { type LangProps, readParams } from "@/i18n/params";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { locale } = await readParams(params);
  const { name, jobTitle, description } = getDictionary(locale).site;
  return {
    metadataBase: new URL(site.url),
    title: { default: `${name} | ${jobTitle}`, template: `%s | ${name}` },
    description,
    applicationName: name,
    authors: [{ name, url: absolute(localePath(locale, '/')) }],
    creator: name,
    manifest: locale === 'ar' ? '/manifest-ar.json' : '/manifest.json',
    other: { 'apple-mobile-web-app-title': locale === 'ar' ? name : 'ShadyShanab' },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    // Set these in Vercel after adding the site to Google Search Console and Bing Webmaster Tools.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
    },
  };
}

// Applies the saved theme before the first paint; dark is the default.
const themeScript = `try{document.documentElement.setAttribute('tp-theme',localStorage.getItem('tp_theme_scheme')==='tp-theme-light'?'tp-theme-light':'tp-theme-dark')}catch(e){}`;

const GOOGLE_FONTS = 'https://fonts.googleapis.com/css2';
const fonts = {
  en: `${GOOGLE_FONTS}?family=Abril+Fatface&family=DM+Sans:wght@400;500;700&family=EB+Garamond:wght@400;500;600;700;800&family=Kufam:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;900&display=swap`,
  // One family for every text, applied in rtl.scss. It has matching Latin letters.
  ar: `${GOOGLE_FONTS}?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap`,
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

export default async function RootLayout({ children, params }: LangProps & { children: React.ReactNode }) {
  const { locale } = await readParams(params);
  const services = getServices(locale).map(({ slug, name }) => ({ slug, name }));

  return (
    <html lang={locale} dir={localeInfo[locale].dir} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{'#loading{display:none}'}</style></noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="me" href={site.linkedin} />
        <link rel="me" href={site.github} />
        <link rel="stylesheet" href={fonts[locale]} />
      </head>
      <body suppressHydrationWarning={true} className="scroll-smooth">
        <I18nProvider locale={locale} t={getDictionary(locale)} services={services}>
          <ThemeProvider>{children}</ThemeProvider>
          <GoogleAnalytics />
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
