// Order matters: later files override earlier ones.
import "wowjs/css/base.css";
import "../../public/assets/css/custom-animation.css";
import "../../public/assets/css/font-awesome-pro.css";
import "../../public/assets/css/fullpage.css";
import "../../public/assets/css/hover-reveal.css";
import "../../public/assets/css/nice-select.css";
import "../../public/assets/css/pagepiling.css";
import "../../public/assets/css/animate.css";
import "react-modal-video/css/modal-video.css";
import "slick-carousel/slick/slick.css";
import "swiper/css/bundle";
import "../../public/assets/css/bootstrap.css";
import "../../public/assets/css/spacing.css";
import "../../public/assets/scss/main.scss";
import ThemeProvider from "@/components/provider/ThemeProvider";
import type { Metadata, Viewport } from "next";
import React from "react";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.jobTitle}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  manifest: '/manifest.json',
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

// Applies the saved theme before the first paint; dark is the default.
const themeScript = `try{document.documentElement.setAttribute('tp-theme',localStorage.getItem('tp_theme_scheme')==='tp-theme-light'?'tp-theme-light':'tp-theme-dark')}catch(e){}`;

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{'#loading{display:none}'}</style></noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="me" href={site.linkedin} />
        <link rel="me" href={site.github} />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@400;500;700&family=EB+Garamond:wght@400;500;600;700;800&family=Kufam:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;900&display=swap"
        />
          <meta name="apple-mobile-web-app-title" content="ShadyShanab" />
      </head>
      <body suppressHydrationWarning={true} className="scroll-smooth">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
