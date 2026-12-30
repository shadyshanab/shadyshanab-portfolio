import type { ProjectData, ProjectScreen } from '@/types/project';

const IMG = '/assets/img/projects/clara';

const screens: ProjectScreen[] = [
    { src: `${IMG}/collection.webp`, title: 'Collection page', caption: 'Ratings and review counts under every product.' },
    { src: `${IMG}/multistyler.webp`, title: 'Product page', caption: 'The rating sits beside the price, with colors, Shop Pay and Klarna below it.' },
    { src: `${IMG}/ratings.webp`, title: 'Customer reviews', caption: 'Bazaarvoice reviews with an overall rating and a breakdown by stars.' },
    { src: `${IMG}/curls.webp`, title: 'Shop by need', caption: 'A collection for curly hair, with tools and hair care together.' },
    { src: `${IMG}/dryer.webp`, title: 'Hair dryer', caption: 'The same clear layout for every device.' },
    { src: `${IMG}/haircare.webp`, title: 'Hair care', caption: 'Care products and accessories, with their discounts.' },
];

export const clara: ProjectData = {
    id: 'clara',
    title: 'Clara',
    technology: 'Shopify',
    tag: 'website',
    date: '2025 - 2026',
    client: 'Clara Group',
    services: ['Shopify Development', 'E-commerce', 'Custom Shopify App', 'Bazaarvoice Integration'],
    description: 'An online store for Clara, a UK brand of hair styling tools and hair care. I built the store on Shopify and set up its Bazaarvoice reviews, including a custom Shopify app that turns products and orders into the feeds Bazaarvoice needs.',
    images: screens.map((screen) => screen.src),
    liveLink: 'https://claragroup.co.uk/',
    caseStudy: {
        tagline: 'A Shopify store for a UK hair tools brand, with a custom app that connects it to Bazaarvoice reviews.',
        role: 'Shopify Developer',
        challenge: [
            'People rarely buy a hair tool from a photo alone. They want to know how it worked for someone else, so ratings had to be visible in the collections, on the product page and in a full reviews section.',
            'Bazaarvoice can only match reviews to products it knows about, and it expects the catalog in its own XML format. Shopify stores brands, categories and barcodes differently, so the two needed something in between.',
        ],
        stats: [
            { value: '2', label: 'feeds for Bazaarvoice: products and orders' },
            { value: '3', label: 'places that show ratings: collection, product and reviews' },
            { value: '1', label: 'custom Shopify app' },
        ],
        features: [
            { title: 'Ratings while browsing', text: 'Stars and review counts appear under each product, so shoppers can compare before they open a page.' },
            { title: 'Full reviews section', text: 'A rating breakdown, customer photos and videos, search and filters, and a form to write a review.' },
            { title: 'Feed generator', text: 'Inside the Shopify admin, the team searches for products, selects them and downloads a feed ready for Bazaarvoice.' },
            { title: 'Shopping by need', text: 'Collections for hair devices, hair care and gifts, and for goals such as volume or natural curls.' },
        ],
        engineering: [
            { title: 'Product feed', text: 'The app reads products through the Shopify GraphQL API and writes the Bazaarvoice XML: brands, categories, SKUs, prices, images and links.' },
            { title: 'Categories that make sense', text: 'Collections become categories, while marketing ones such as "Sale" or "Best sellers" are skipped. Shopify\'s own category is the fallback.' },
            { title: 'Clean barcodes', text: 'Barcodes are stripped to digits and sorted by length into EAN and UPC, the two types the feed keeps apart.' },
            { title: 'Order feed', text: 'A second feed lists shipped orders and their products in the format Bazaarvoice uses to ask buyers for a review.' },
        ],
        stack: ['Shopify', 'Shopify GraphQL API', 'Bazaarvoice', 'React Router', 'React', 'TypeScript', 'Polaris', 'Prisma', 'XML', 'Docker'],
        screens,
        screensNote: 'Screenshots from the live store.',
    },
};
