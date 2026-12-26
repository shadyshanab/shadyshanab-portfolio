interface Shot { src: string; position?: string }

/** The projects that get a full-screen scene on the home page, in order. */
export interface FeaturedProject {
    /** Key in `allProjects`; also the /portfolio-details/[id] link. */
    id: string;
    statement: string;
    color: string;
    /** One wide screenshot for websites, three phone screens for apps. */
    screens: string[];
    /** The single image beside the story on phones. */
    detail: Shot;
    /**
     * The gallery beside the story on larger screens.
     * Websites: seven, laid out wide, pair, wide, pair, wide; the fourth sits in the centre.
     * Apps: six, three down the left column and then three down the right.
     */
    gallery: Shot[];
}

// Compressed copies: the Cloudinary originals are too heavy to load this many at once.
const IMG = '/assets/img/projects';

export const featuredProjects: FeaturedProject[] = [
    {
        id: 'meetntrain',
        statement: 'Find people to train and play sports with across the UAE.',
        color: '#c94a08',
        screens: [`${IMG}/meetntrain/web/home.webp`],
        detail: { src: `${IMG}/meetntrain/web/explore.webp`, position: '2% 50%' },
        gallery: [
            { src: `${IMG}/meetntrain/web/venues.webp` },
            { src: `${IMG}/meetntrain/web/event.webp`, position: '22% 35%' },
            { src: `${IMG}/meetntrain/web/pricing.webp`, position: '40% 85%' },
            { src: `${IMG}/meetntrain/web/explore.webp` },
            { src: `${IMG}/meetntrain/web/players.webp`, position: '8% 30%' },
            { src: `${IMG}/meetntrain/web/communities.webp`, position: '12% 95%' },
            { src: `${IMG}/meetntrain/web/organizers.webp` },
        ],
    },
    {
        id: 'kemet',
        statement: 'Explore Egypt\'s most famous landmarks in immersive VR.',
        color: '#80572f',
        screens: [`${IMG}/kemet/place.webp`, `${IMG}/kemet/home.webp`, `${IMG}/kemet/folklore.webp`],
        detail: { src: `${IMG}/kemet/tour.webp`, position: '50% 45%' },
        gallery: [
            { src: `${IMG}/kemet/destinations.webp` },
            { src: `${IMG}/kemet/tour.webp` },
            { src: `${IMG}/kemet/home-arabic.webp` },
            { src: `${IMG}/kemet/splash.webp` },
            { src: `${IMG}/kemet/recommended.webp` },
            { src: `${IMG}/kemet/related.webp` },
        ],
    },
    {
        id: 'alsaad-keys',
        statement: 'A bilingual car-key store with 7,900+ products and search by photo.',
        color: '#7d0d14',
        screens: [`${IMG}/alsaad-keys/home-dark.webp`],
        detail: { src: `${IMG}/alsaad-keys/product.webp`, position: '8% 50%' },
        gallery: [
            { src: `${IMG}/alsaad-keys/shop.webp` },
            { src: `${IMG}/alsaad-keys/product.webp`, position: '20% 65%' },
            { src: `${IMG}/alsaad-keys/admin-overview.webp`, position: '30% 55%' },
            { src: `${IMG}/alsaad-keys/photo-search.webp` },
            { src: `${IMG}/alsaad-keys/home-arabic.webp`, position: '22% 45%' },
            { src: `${IMG}/alsaad-keys/admin-products.webp`, position: '35% 60%' },
            { src: `${IMG}/alsaad-keys/admin-arabic-dark.webp` },
        ],
    },
    {
        id: 'news-app',
        statement: 'Education news, exam templates and study resources for students.',
        color: '#125468',
        screens: [`${IMG}/news-app/articles.webp`, `${IMG}/news-app/menu.webp`, `${IMG}/news-app/home.webp`],
        detail: { src: `${IMG}/news-app/story.webp`, position: '50% 52%' },
        gallery: [
            { src: `${IMG}/news-app/videos.webp` },
            { src: `${IMG}/news-app/story.webp` },
            { src: `${IMG}/news-app/newsletter.webp` },
            { src: `${IMG}/news-app/sections.webp` },
            { src: `${IMG}/news-app/media.webp` },
            { src: `${IMG}/news-app/about.webp` },
        ],
    },
    {
        id: 'meetntrain-dashboard',
        statement: 'Everything a sports community needs to sell, manage and grow.',
        color: '#26282e',
        screens: [`${IMG}/meetntrain/organizer/dark-home.webp`],
        detail: { src: `${IMG}/meetntrain/organizer/reports.webp`, position: '32% 50%' },
        gallery: [
            { src: `${IMG}/meetntrain/organizer/events.webp` },
            { src: `${IMG}/meetntrain/organizer/revenue.webp`, position: '25% 15%' },
            { src: `${IMG}/meetntrain/organizer/event.webp`, position: '30% 35%' },
            { src: `${IMG}/meetntrain/organizer/reports.webp` },
            { src: `${IMG}/meetntrain/organizer/home.webp`, position: '95% 45%' },
            { src: `${IMG}/meetntrain/organizer/memberships.webp`, position: '35% 70%' },
            { src: `${IMG}/meetntrain/organizer/products.webp` },
        ],
    },
    {
        id: 'city-stores',
        statement: 'Imagine Uber Eats for clothes, from the boutiques near you.',
        color: '#39406b',
        screens: [`${IMG}/city-stores/products.webp`, `${IMG}/city-stores/welcome.webp`, `${IMG}/city-stores/outlet.webp`],
        detail: { src: `${IMG}/city-stores/shirt.webp`, position: '50% 0%' },
        gallery: [
            { src: `${IMG}/city-stores/store.webp` },
            { src: `${IMG}/city-stores/shirt.webp` },
            { src: `${IMG}/city-stores/shops.webp` },
            { src: `${IMG}/city-stores/shop-list.webp` },
            { src: `${IMG}/city-stores/shorts.webp` },
            { src: `${IMG}/city-stores/basket.webp` },
        ],
    },
    {
        id: 'digital-sales',
        statement: 'Digital marketing campaigns, analytics and client reporting in one place.',
        color: '#7c554b',
        screens: [`${IMG}/digital-sales/home.webp`],
        detail: { src: `${IMG}/digital-sales/industries.webp`, position: '50% 60%' },
        gallery: [
            { src: `${IMG}/digital-sales/services.webp` },
            { src: `${IMG}/digital-sales/about.webp`, position: '12% 35%' },
            { src: `${IMG}/digital-sales/process.webp`, position: '45% 75%' },
            { src: `${IMG}/digital-sales/industries.webp` },
            { src: `${IMG}/digital-sales/projects.webp`, position: '50% 45%' },
            { src: `${IMG}/digital-sales/clients.webp`, position: '18% 25%' },
            { src: `${IMG}/digital-sales/insights.webp` },
        ],
    },
    {
        id: 'lycee-balzak-erp',
        statement: 'One system to run a whole school, from admissions to accounting.',
        color: '#1f4e96',
        screens: [`${IMG}/lyceebalzak/home.webp`],
        detail: { src: `${IMG}/lyceebalzak/dashboard.webp`, position: '85% 50%' },
        gallery: [
            { src: `${IMG}/lyceebalzak/classes.webp`, position: '0% 50%' },
            { src: `${IMG}/lyceebalzak/refund-invoice.webp`, position: '50% 35%' },
            { src: `${IMG}/lyceebalzak/student.webp`, position: '25% 45%' },
            { src: `${IMG}/lyceebalzak/dashboard.webp` },
            { src: `${IMG}/lyceebalzak/permissions.webp`, position: '6% 60%' },
            { src: `${IMG}/lyceebalzak/receivable.webp`, position: '6% 35%' },
            { src: `${IMG}/lyceebalzak/purchase-invoice.webp`, position: '0% 50%' },
        ],
    },
];
