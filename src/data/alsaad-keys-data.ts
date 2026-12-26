import type { ProjectData, ProjectScreen } from '@/types/project';

const IMG = '/assets/img/projects/alsaad-keys';

const screens: ProjectScreen[] = [
    { src: `${IMG}/home.webp`, title: 'Storefront', caption: 'Homepage with guided search, categories and limited-time offers.' },
    { src: `${IMG}/photo-search.webp`, title: 'Search by photo', caption: 'Upload a photo of a key and get the closest matches from the whole catalog.' },
    { src: `${IMG}/shop.webp`, title: 'Shop', caption: 'Thousands of products filtered by category, car brand and manufacturer.' },
    { src: `${IMG}/product.webp`, title: 'Product page', caption: 'Compatible cars and full specs, with prices reserved for approved dealers.' },
    { src: `${IMG}/home-arabic.webp`, title: 'Arabic first', caption: 'A complete right-to-left layout, not only translated text.' },
    { src: `${IMG}/home-dark.webp`, title: 'Dark mode', caption: 'Both languages work in light and dark themes.' },
    { src: `${IMG}/admin-overview.webp`, title: 'Admin overview', caption: 'Revenue, orders, pending dealers and new price requests.' },
    { src: `${IMG}/admin-products.webp`, title: 'Products & pricing', caption: 'Inline editing, exchange rates, locked prices and timed offers in one table.' },
    { src: `${IMG}/admin-orders.webp`, title: 'Orders', caption: 'Website orders and WhatsApp sales tracked in the same place.' },
    { src: `${IMG}/admin-dealers.webp`, title: 'Dealers', caption: 'Approve, reject or suspend wholesale accounts.' },
    { src: `${IMG}/admin-arabic-dark.webp`, title: 'Admin in Arabic', caption: 'The dashboard is bilingual and themed too.' },
];

export const alsaadKeys: ProjectData = {
    id: 'alsaad-keys',
    title: 'Alsaad Keys',
    technology: 'Next.js',
    tag: 'website',
    date: '2026 - Present',
    client: 'Al Saad for Import & Export',
    services: ['Full Stack Development', 'E-commerce', 'AI Image Search', 'Admin Dashboard', 'Deployment'],
    description: 'A bilingual wholesale and retail store for an Egyptian importer of car keys, remotes, transponder chips and key-programming tools. Retail customers request a price on WhatsApp, while approved dealers see wholesale prices, order online and receive PDF and Excel invoices. I built the whole product: storefront, admin dashboard, API, database and deployment.',
    images: screens.map((screen) => screen.src),
    liveLink: 'https://alsaadkeys.io/',
    caseStudy: {
        tagline: 'A bilingual car-key store with 7,900+ products, dealer-only pricing and search by photo.',
        role: 'Full Stack Developer',
        challenge: [
            'Car keys are hard to shop for. Thousands of them look almost the same, the right one depends on the car, the year and the chip, and many customers do not know the name of what they need. They only have the old key in their hand.',
            'The store also serves two kinds of customers. Dealers buy wholesale and need their own prices, and retail customers must never see those prices. The website had to make a very large catalog easy to search and keep the two apart.',
        ],
        stats: [
            { value: '7,900+', label: 'products in the catalog' },
            { value: '100', label: 'car brands covered' },
            { value: '2', label: 'languages, Arabic and English' },
            { value: '140', label: 'automated tests' },
        ],
        features: [
            { title: 'Search by photo', text: 'Customers photograph a key and see the products that look most like it, ranked by similarity.' },
            { title: 'Dealer accounts', text: 'Wholesale prices, a cart and invoices unlock only after the admin approves a dealer.' },
            { title: 'WhatsApp sales flow', text: 'Price requests, product requests and order confirmations open WhatsApp with the details filled in.' },
            { title: 'Pricing engine', text: 'Products are priced in USD and converted to EGP from one exchange rate, with locked prices and timed offers.' },
        ],
        engineering: [
            { title: 'Self-hosted AI', text: 'The image model and the label text reader run on the store\'s own server, with no outside service and no cost per search.' },
            { title: 'Products from photos', text: 'The admin uploads photos and gets drafts predicted from similar products and the text on the box, ready to review.' },
            { title: 'Prices that don\'t leak', text: 'Dealer prices never reach the browser or the API response unless the viewer is approved.' },
            { title: 'One service layer', text: 'The website and a versioned REST API, ready for a mobile app, share the same business logic.' },
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'PostgreSQL', 'Drizzle ORM', 'Better Auth', 'next-intl', 'Zod', 'DINOv2', 'ONNX Runtime', 'Motion', 'Recharts', 'Vitest', 'Docker'],
        screens,
        screensNote: 'Admin screenshots show the real interface with sample data.',
    },
};
