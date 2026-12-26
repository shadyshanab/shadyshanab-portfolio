import type { ProjectData, ProjectScreen } from '@/types/project';

const IMG = '/assets/img/projects/meetntrain';
const images = (screens: ProjectScreen[]) => screens.map((screen) => screen.src);

const webScreens: ProjectScreen[] = [
    { src: `${IMG}/web/home.webp`, title: 'Homepage', caption: 'Member-first landing page that leads to this week\'s sessions.' },
    { src: `${IMG}/web/explore.webp`, title: 'Explore', caption: 'Cinematic slideshow of upcoming events with live prices and remaining spots.' },
    { src: `${IMG}/web/event.webp`, title: 'Event page', caption: 'Event details and ticket selection side by side, one tap from checkout.' },
    { src: `${IMG}/web/communities.webp`, title: 'Communities', caption: 'Searchable directory of clubs, studios and crews, filtered by sport.' },
    { src: `${IMG}/web/players.webp`, title: 'Find players', caption: 'Join a game on your own: live session counts and prices by sport and city.' },
    { src: `${IMG}/web/organizers.webp`, title: 'For organizers', caption: 'Product page that presents the organizer dashboard to community owners.' },
    { src: `${IMG}/web/pricing.webp`, title: 'Pricing', caption: 'Four plans with a monthly / annual switch.' },
    { src: `${IMG}/web/venues.webp`, title: 'For venues', caption: 'Landing page for courts, studios and pitches.' },
];

const organizerScreens: ProjectScreen[] = [
    { src: `${IMG}/organizer/home.webp`, title: 'Business overview', caption: 'Revenue, bookings and upcoming events at a glance.' },
    { src: `${IMG}/organizer/events.webp`, title: 'Events', caption: 'Every event with its status, capacity and revenue.' },
    { src: `${IMG}/organizer/event.webp`, title: 'Event details', caption: 'Live stats, recurring dates, attendees and quick actions.' },
    { src: `${IMG}/organizer/reports.webp`, title: 'Reports & analytics', caption: 'Fill rate, repeat attendance, growth and spend distribution.' },
    { src: `${IMG}/organizer/revenue.webp`, title: 'Revenue & payouts', caption: 'Available balance, payout requests and every invoice behind them.' },
    { src: `${IMG}/organizer/memberships.webp`, title: 'Memberships', caption: 'Credit-based memberships with pricing, expiry and activation.' },
    { src: `${IMG}/organizer/products.webp`, title: 'Products', caption: 'Inventory and sales tracking for merchandise and add-ons.' },
    { src: `${IMG}/organizer/forms.webp`, title: 'Forms', caption: 'Reusable registration and health forms attached to events.' },
    { src: `${IMG}/organizer/embed.webp`, title: 'Website embed', caption: 'A booking widget organizers can place on their own website.' },
    { src: `${IMG}/organizer/dark-home.webp`, title: 'Dark mode', caption: 'Every screen is built from design tokens for light and dark themes.' },
];

const adminScreens: ProjectScreen[] = [
    { src: `${IMG}/admin/home.webp`, title: 'Operations home', caption: 'What needs attention today and how the business is doing.' },
    { src: `${IMG}/admin/financial.webp`, title: 'Financial reports', caption: 'Profit breakdown and month-by-month platform performance.' },
    { src: `${IMG}/admin/metrics.webp`, title: 'Platform metrics', caption: 'Booking funnel, active users and monthly trends.' },
    { src: `${IMG}/admin/commreport.webp`, title: 'Community metrics', caption: 'Community health and share of sales, community by community.' },
    { src: `${IMG}/admin/communities.webp`, title: 'Communities', caption: 'Verified communities with commission, plan, health and status.' },
    { src: `${IMG}/admin/events.webp`, title: 'Events', caption: 'Browse, feature or cancel any event on the platform.' },
];

const SAMPLE_DATA_NOTE = 'Screenshots show the real interface with sample data.';

const webCard = { id: 'meetntrain', title: 'Member Web App', text: 'Discover communities, book sessions and pay online.', image: webScreens[0].src };
const organizerCard = { id: 'meetntrain-dashboard', title: 'Organizer Dashboard', text: 'Run events, memberships, products and payouts.', image: organizerScreens[0].src };
const adminCard = { id: 'meetntrain-admin', title: 'Admin Dashboard', text: 'Finance, verification and platform operations.', image: adminScreens[0].src };

export const meetntrain: ProjectData = {
    id: 'meetntrain',
    title: 'MeetnTrain',
    technology: 'Next.js',
    tag: 'website',
    date: '2024 - Present',
    client: 'MeetnTrain',
    services: ['Front End Development', 'Payments Integration', 'Technical SEO', 'Performance'],
    description: 'MeetnTrain is a UAE sports-community platform used by more than 50,000 people. They find and book padel, football, basketball, volleyball, badminton and running sessions, buy memberships and products, and follow their communities, while clubs run their whole business on it. I build the front end of its three products: the public web app, the organizer dashboard and the internal admin dashboard.',
    images: images(webScreens),
    liveLink: 'https://www.meetntrain.com/',
    caseStudy: {
        tagline: 'One sports-community platform, three products: a member web app, an organizer dashboard and an admin dashboard.',
        role: 'Front End Developer',
        challenge: [
            'People who want to train with others have to find a session, check that there is a place and pay for it, often in different apps and chats. Clubs have the same problem from the other side, with bookings, members and payments in separate tools.',
            'MeetnTrain brings both sides together. Members book events, buy memberships and products, and each community has its own page. The web app has to stay fast, easy to find in search and safe with payments while thousands of people use it.',
        ],
        stats: [
            { value: '50,000+', label: 'people use it' },
            { value: '700+', label: 'communities on the platform' },
            { value: '3', label: 'products on one shared API' },
            { value: '2024', label: 'building it since' },
        ],
        features: [
            { title: 'Discovery', text: 'Explore, events calendar, find-players and community directory pages, organized by sport and city.' },
            { title: 'Booking & checkout', text: 'Tickets, memberships and products with saved cards, promo codes, wallet credit and cash.' },
            { title: 'Payments', text: 'Stripe cards with 3D Secure, Apple Pay, Google Pay and Tabby buy-now-pay-later.' },
            { title: 'Embeddable widget', text: 'Communities sell their events, memberships and products from their own website.' },
        ],
        engineering: [
            { title: 'SEO as a feature', text: 'Statically regenerated sport and city pages, structured data, a generated sitemap and permanent redirects for legacy URLs.' },
            { title: 'Gradual API migration', text: 'A typed data layer and per-surface feature flags let each area move to the new backend on its own, with a safe fallback.' },
            { title: 'Reliable payments', text: 'Idempotent requests, and offline payments fail visibly instead of silently retrying later.' },
            { title: 'Secure sessions', text: 'Refresh tokens stay in httpOnly cookies and never reach client-side JavaScript.' },
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Redux Toolkit', 'TanStack Query', 'SWR', 'Stripe', 'Tabby', 'Firebase', 'Google Maps', 'Framer Motion', 'GSAP', 'Sentry', 'AWS'],
        screens: webScreens,
        related: [organizerCard, adminCard],
    },
};

export const meetntrainDashboard: ProjectData = {
    id: 'meetntrain-dashboard',
    title: 'MeetnTrain Dashboard',
    technology: 'React',
    tag: 'website',
    date: '2024 - Present',
    client: 'MeetnTrain',
    services: ['Front End Development', 'Design System', 'Data Visualization', 'Payments & Billing'],
    description: 'The dashboard community owners use to run their business on MeetnTrain. It brings events, ticketing, memberships, products, forms, waivers, promo codes, member insights, revenue and payouts into one place, so clubs and studios don\'t need a separate tool for each.',
    images: images(organizerScreens),
    liveLink: 'https://dashboard.meetntrain.com/',
    caseStudy: {
        tagline: 'Everything a sports community needs to sell, manage and grow, in one dashboard.',
        role: 'Front End Developer',
        stats: [
            { value: '10', label: 'business areas in one place' },
            { value: '50+', label: 'reusable UI components' },
            { value: '320+', label: 'commits' },
            { value: '2', label: 'themes, light and dark' },
        ],
        features: [
            { title: 'Events', text: 'A guided wizard for one-off and recurring events, with tickets, teams, guests, attendees and live stats.' },
            { title: 'Memberships & products', text: 'Credit-based memberships, inventory, promo codes and buyer history.' },
            { title: 'Insights', text: 'Fill rate, repeat attendance, top spenders and dormant members, with print and export.' },
            { title: 'Revenue & billing', text: 'Itemized invoices, payout requests and self-service subscription plans.' },
        ],
        engineering: [
            { title: 'In-house design system', text: 'Tables, drawers, forms, charts and states built from shared design tokens.' },
            { title: 'Migration without a rewrite', text: 'Feature flags move whole surfaces between API versions while shared view models keep the UI unchanged.' },
            { title: 'Safe money handling', text: 'Amounts are integers in minor units, formatted in one place for every currency.' },
            { title: 'Seeded previews', text: 'Real screens run on fixture data, so they can be checked against Figma without signing in.' },
        ],
        stack: ['React 18', 'JavaScript', 'Vite', 'React Router', 'Redux', 'React Query', 'SCSS', 'Bootstrap', 'Tailwind CSS', 'Formik', 'ApexCharts', 'FullCalendar', 'Stripe', 'Jest', 'Sentry', 'AWS'],
        screens: organizerScreens,
        screensNote: SAMPLE_DATA_NOTE,
        related: [webCard, adminCard],
    },
};

export const meetntrainAdmin: ProjectData = {
    id: 'meetntrain-admin',
    title: 'MeetnTrain Admin',
    technology: 'React',
    tag: 'website',
    date: '2026 - Present',
    client: 'MeetnTrain',
    services: ['Front End Development', 'Analytics & Reporting', 'Internal Tools'],
    description: 'The internal dashboard the MeetnTrain team uses to run the platform: financial and platform reports, community verification, user support, refunds, moderation, invoices and payouts, subscriptions, promo codes and push notifications.',
    images: images(adminScreens),
    // Internal tool: the sign-in page is deliberately not linked from the portfolio.
    liveLink: '#',
    caseStudy: {
        tagline: 'The control room behind the platform: finance, verification, support and operations.',
        role: 'Front End Developer',
        stats: [
            { value: '4', label: 'analytics reports' },
            { value: '20+', label: 'screens' },
            { value: '100%', label: 'TypeScript, strict mode' },
            { value: '2026', label: 'built from scratch' },
        ],
        features: [
            { title: 'Reporting', text: 'Financial, platform, community and wallet reports with period filters and export.' },
            { title: 'Verification', text: 'Review queues for new organizers, communities and re-submitted documents.' },
            { title: 'Finance operations', text: 'Invoices, payouts, refunds and subscription payments.' },
            { title: 'Support & moderation', text: 'User lookup, phone verification, user reports and referrals.' },
        ],
        engineering: [
            { title: 'Contract-driven types', text: 'API types are generated from OpenAPI, so a backend change surfaces as a compile error.' },
            { title: 'State in the URL', text: 'Tabs and filters are validated search params, so any view can be shared as a link.' },
            { title: 'Protected actions', text: 'Idempotency keys on financial actions prevent double payouts and refunds.' },
            { title: 'Hardened sessions', text: 'httpOnly refresh cookies, a content security policy and automatic sign-out when idle.' },
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'TanStack Router', 'TanStack Query', 'TanStack Table', 'Redux Toolkit', 'Recharts', 'React Hook Form', 'Zod', 'Tailwind CSS 4', 'shadcn/ui', 'Vitest', 'Sentry', 'AWS'],
        screens: adminScreens,
        screensNote: SAMPLE_DATA_NOTE,
        related: [webCard, organizerCard],
    },
};
