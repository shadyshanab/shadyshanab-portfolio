export interface Service {
    /** /services/[slug] */
    slug: string;
    /** Short name for links and breadcrumbs. */
    name: string;
    /** Page title in search results; "| Shady Shanab" is added after it. */
    title: string;
    metaDescription: string;
    heading: string;
    intro: string;
    does: { title: string; text: string }[];
    /** Keys in `allProjects`. */
    projects: string[];
    proof: string;
    stack: string[];
    questions: { question: string; answer: string }[];
}

export const services: Service[] = [
    {
        slug: 'software-engineer',
        name: 'Software engineering',
        title: 'Software Engineer in Cairo, Egypt',
        metaDescription:
            'Software engineer in Cairo, Egypt, for hire on custom business software: web systems, mobile apps, ERP, APIs and databases. See real projects and get in touch.',
        heading: 'Software engineer in Cairo, Egypt, for custom software',
        intro:
            'I am Shady Shanab, a freelance software engineer in Cairo, Egypt. I build software around the way a business works: the screens people use, the API and database behind them, and the deployment. I have a Computer Science degree, first of my batch, and I work with clients across Egypt, in the UAE and remotely.',
        does: [
            { title: 'Custom business software', text: 'Systems for sales, stock, bookings or staff, when a ready-made product does not fit the way you work.' },
            { title: 'APIs and databases', text: 'One set of business rules in PostgreSQL and a REST API, shared by the website, the dashboard and a future mobile app.' },
            { title: 'Taking over existing software', text: 'Reading the code you already have, fixing what blocks you and replacing old parts one at a time while the product keeps running.' },
            { title: 'AI features with a purpose', text: 'Such as search by photo, where a customer photographs a car key and sees the closest products.' },
        ],
        proof:
            'For Alsaad Keys I built the whole product: a store with 7,900+ products, an admin dashboard, a versioned API, and photo search that runs on the store\'s own server. Before that I spent two years on ERP products, and since 2024 I have worked on MeetnTrain, a platform with 50,000+ users.',
        projects: ['alsaad-keys', 'meetntrain-dashboard', 'inventory-management-system', 'jewelry'],
        stack: ['TypeScript', 'JavaScript', 'Next.js', 'React', 'React Native', 'PostgreSQL', 'Drizzle ORM', 'REST APIs', 'Docker', 'Vitest', 'Git', 'AWS'],
        questions: [
            { question: 'What is the difference between a software engineer, a software developer and a programmer?', answer: 'In Egypt the titles are often used for the same job. Strictly, a programmer writes the code, a developer builds a working product, and a software engineer also decides how the parts fit together so the system can grow. On a freelance project I do all three.' },
            { question: 'Do you work only in Cairo, or anywhere in Egypt?', answer: 'Anywhere. I am based in Cairo, and I work online with clients in the rest of Egypt, the UAE and other countries.' },
            { question: 'How does a software project start?', answer: 'With the problem, not the technology. You tell me who will use the software and what slows them down today. We agree on a first version that is useful by itself, then add to it.' },
            { question: 'Can you work with my current team?', answer: 'Yes. I work in teams at MeetnTrain and did the same at Egy Codes, so I can take one part of the product while your team keeps the rest.' },
        ],
    },
    {
        slug: 'web-developer',
        name: 'Web development',
        title: 'Freelance Web Developer in Cairo, Egypt',
        metaDescription:
            'Freelance web developer and web engineer in Cairo, Egypt. Next.js and React websites, web apps, online stores and dashboards, for clients in Egypt and the UAE.',
        heading: 'Freelance web developer and web engineer in Cairo, Egypt',
        intro:
            'I am a freelance web developer in Cairo, Egypt. I build websites and web apps that load fast, are ready for search engines and are easy to use: marketing sites, online stores, booking platforms and dashboards. I work with clients in Egypt and the UAE and remotely.',
        does: [
            { title: 'Websites and landing pages', text: 'Responsive pages with clear content, fast loading and search engine basics built in from the start.' },
            { title: 'Web apps', text: 'Booking, memberships, accounts and payments, with Stripe, Apple Pay, Google Pay and Tabby at checkout.' },
            { title: 'Online stores', text: 'Custom stores in Next.js, or WooCommerce and Shopify when a ready-made platform fits better.' },
            { title: 'Dashboards', text: 'Reports, tables, charts and permissions for the people who run the business every day.' },
        ],
        proof:
            'Since 2024 I have built the front end of MeetnTrain, a UAE sports platform with 50,000+ users and 700+ communities. I also built Alsaad Keys, a store in Arabic and English with 7,900+ products, from the database to deployment.',
        projects: ['meetntrain', 'alsaad-keys', 'venues', 'digital-sales'],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'TanStack Query', 'PostgreSQL', 'Stripe', 'WordPress', 'Shopify', 'AWS'],
        questions: [
            { question: 'Can I hire you for a freelance project?', answer: 'Yes. I take freelance web projects from clients in Egypt, the UAE and other countries, and work remotely from Cairo. Tell me what you want to build and I will reply by email.' },
            { question: 'Can you build the whole product or only the front end?', answer: 'Both. Front end is my main work, and I built Alsaad Keys end to end: storefront, admin dashboard, API, database and deployment.' },
            { question: 'Do you build websites in Arabic?', answer: 'Yes. Alsaad Keys runs in Arabic and English, including right-to-left layouts and a bilingual admin dashboard.' },
            { question: 'Can you improve a site that already exists?', answer: 'Yes. At MeetnTrain I moved a live product to a new API one area at a time, so the site kept working during the change.' },
            { question: 'Do I need a web developer, a web engineer or a web programmer?', answer: 'For most websites they are the same person. "Web programmer" usually means the one who writes the code, and "web engineer" the one who also plans the database, speed and security. I cover both, from the first page to deployment.' },
        ],
    },
    {
        slug: 'online-store-developer',
        name: 'Online stores and Shopify',
        title: 'Online Store & Shopify Developer in Egypt',
        metaDescription:
            'Online store and Shopify developer in Cairo, Egypt. Shopify, WooCommerce and custom stores in Arabic and English, with real projects and prices in EGP.',
        heading: 'Online store and Shopify developer in Cairo, Egypt',
        intro:
            'I am a freelance e-commerce developer in Cairo, Egypt. I build online stores on Shopify and WooCommerce, and custom stores when the way you sell does not fit a ready-made platform. I also improve stores that are already open and connect them to other systems.',
        does: [
            { title: 'Shopify stores', text: 'Setup, theme, collections, product pages and discounts, in a store your team can run without a developer.' },
            { title: 'WooCommerce stores', text: 'A store on WordPress with no monthly platform plan, for shops that want more control over hosting and content.' },
            { title: 'Custom online stores', text: 'Dealer prices, approval steps, very large catalogs or unusual search, with an admin dashboard shaped around your team.' },
            { title: 'Shopify apps and integrations', text: 'Custom apps, product and order feeds, and links to reviews, payment or stock systems through their APIs.' },
        ],
        proof:
            'For Clara, a UK hair tools brand, I built the Shopify store and a custom app that turns its products and orders into the feeds Bazaarvoice reviews need. Alsaad Keys is a custom store in Arabic and English with 7,900+ products, dealer-only prices and search by photo. Veilya is a WooCommerce store for hijabs and accessories.',
        projects: ['clara', 'alsaad-keys', 'veilya', 'city-stores'],
        stack: ['Shopify', 'Shopify GraphQL API', 'WooCommerce', 'WordPress', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Stripe', 'Bazaarvoice', 'Docker'],
        questions: [
            { question: 'How much does an online store cost in Egypt?', answer: 'With me, a store on Shopify or WooCommerce is 12,000 to 20,000 EGP, and a custom store with its own admin dashboard is 25,000 to 35,000 EGP. The domain, the hosting or Shopify plan and the payment fees are paid separately.' },
            { question: 'Shopify, WooCommerce or a custom store?', answer: 'Shopify is the quickest to open and the easiest to run, for a monthly plan in dollars. WooCommerce has no monthly plan, but you look after hosting and updates. Choose a custom store only when your prices, search or approval steps fit neither.' },
            { question: 'Can customers pay cash on delivery or by card?', answer: 'Yes. Shopify and WooCommerce both support cash on delivery. Cards and wallets need an account with a payment gateway that works in Egypt, such as Paymob or Fawry. The account is in your name, so start its paperwork early.' },
            { question: 'Can the store work in Arabic and English?', answer: 'Yes. Alsaad Keys runs in both languages, with a full right-to-left layout. On Shopify and WooCommerce it depends on the theme, so I check that before we choose one.' },
            { question: 'Can you improve a store I already have?', answer: 'Yes. I can fix the design, speed or product pages, or add a feature such as reviews. Send me the link and tell me what bothers you most.' },
            { question: 'Can I add products and change prices myself?', answer: 'Yes. Shopify and WooCommerce have their own admin panels, and a custom store gets a dashboard made for the way you work.' },
        ],
    },
    {
        slug: 'mobile-app-developer',
        name: 'Mobile app development',
        title: 'Mobile App Developer in Cairo, Egypt',
        metaDescription:
            'Freelance mobile app developer and app engineer in Cairo, Egypt. One React Native codebase for iOS and Android. See tourism, shopping and education apps.',
        heading: 'Mobile app engineer and developer in Cairo, Egypt',
        intro:
            'I am a freelance mobile app developer in Cairo, Egypt, working with React Native. One codebase serves both iOS and Android, so you hire one developer for both. My apps so far cover tourism, local shopping and education.',
        does: [
            { title: 'Apps for iOS and Android', text: 'One React Native codebase, so features reach both platforms together.' },
            { title: 'Shopping and local discovery', text: 'Browsing nearby shops, product pages and a basket, with a dashboard for the store owner.' },
            { title: 'Content apps', text: 'News, study resources and announcements that are easy to browse and keep up to date.' },
            { title: 'Apps beside a web product', text: 'React on the web and React Native on the phone share language, tools and often code.' },
        ],
        proof:
            'Kemet lets people explore Egypt\'s landmarks in VR, City Stores connects shoppers with nearby boutiques, and Nabgha brings education news and exam templates to students.',
        projects: ['kemet', 'city-stores', 'news-app'],
        stack: ['React Native', 'React', 'TypeScript', 'JavaScript', 'Redux', 'React Query', 'Figma'],
        questions: [
            { question: 'Can I hire you to build only the app?', answer: 'Yes. I can build the app on its own, or the website and dashboard beside it as well. I work remotely from Cairo.' },
            { question: 'Do I need separate iOS and Android apps?', answer: 'Usually not. React Native covers both from one codebase, which is less to build and less to maintain.' },
            { question: 'Should I start with an app or a website?', answer: 'If people need to find you through search, start with the web. If they will come back often or need the camera, notifications or offline use, an app is worth it.' },
            { question: 'Can the app work with my existing system?', answer: 'Yes, if the system has an API. If it does not, the API is the first thing to build.' },
            { question: 'What is the difference between an app engineer, an app developer and an app programmer?', answer: 'Very little in practice. People in Egypt search for a mobile application engineer, an app developer or an app programmer and mean the same person: someone who can take an app from an idea to a phone. What matters is whether they have built apps like yours.' },
            { question: 'How much does a mobile app cost in Egypt?', answer: 'With me, a content app is 15,000 to 25,000 EGP, and an app with accounts, orders and a dashboard is 30,000 to 60,000 EGP. Special features such as VR cost more. One price covers both iOS and Android.' },
        ],
    },
    {
        slug: 'erp-developer',
        name: 'ERP development',
        title: 'Custom ERP System Developer in Egypt',
        metaDescription:
            'Freelance ERP developer for hire in Cairo, Egypt. Custom ERP systems for schools, jewelry stores and growing companies: accounting, sales, stock, HR and payroll.',
        heading: 'Freelance ERP developer for custom business systems',
        intro:
            'I am a freelance ERP developer in Cairo, Egypt. I build the ERP screens a business works in all day: accounting, sales, purchases, stock, HR and reports. I spent two years on ERP products at Egy Codes, for schools, jewelry stores and general companies.',
        does: [
            { title: 'Accounting', text: 'Journals, invoices, receivables and expenses, with reports for the people who need the totals.' },
            { title: 'Sales, purchases and stock', text: 'Orders, suppliers, stock levels and serial tracking for items that must be followed one by one.' },
            { title: 'HR and payroll', text: 'Attendance, leave, payroll, recruitment, performance and employee documents.' },
            { title: 'Roles and dashboards', text: 'Permissions for each role, and a dashboard that shows what needs attention.' },
        ],
        proof:
            'I have worked on five business systems: a school ERP for Lycée Balzac, a general company ERP, an HR system, a jewelry system with serial tracking, and an inventory system built with Next.js.',
        projects: ['lycee-balzak-erp', 'standard-erp', 'hr', 'jewelry', 'inventory-management-system'],
        stack: ['React', 'Next.js', 'TypeScript', 'Redux', 'Redux-Saga', 'Ant Design', 'Material UI', 'Styled Components', 'Axios', 'GitLab'],
        questions: [
            { question: 'Can I hire you to join a team that is already building an ERP?', answer: 'Yes. My ERP work at Egy Codes was as a front end developer, so I can take the screens and modules while your team keeps the rest.' },
            { question: 'Is a custom ERP better than a ready-made one?', answer: 'Not always. A ready-made ERP is a good fit when your process is standard. Custom makes sense when the way you work is the advantage, such as tracking every jewelry item by serial number.' },
            { question: 'Can we start with one module?', answer: 'Yes, and I recommend it. Start with the module that costs you the most time today, then add the others around it.' },
            { question: 'Which industries have you built ERP systems for?', answer: 'Schools, jewelry stores and general trading companies, plus HR and inventory systems that work in any industry.' },
            { question: 'How much does an ERP system cost in Egypt?', answer: 'With me, a custom system starts from 40,000 EGP and is priced by module, so you can begin with the part you need most. Ask for the price of the first module alone, not only of the whole system.' },
        ],
    },
    {
        slug: 'gold-shop-software',
        name: 'Gold shop systems',
        title: 'Gold & Jewelry Store Software in Egypt',
        metaDescription:
            'Gold shop and jewelry store software in Egypt: a barcode for every piece, with its karat, weight, price and photo, plus purchases, refunds, sales and stock.',
        heading: 'Gold and jewelry store software in Egypt',
        intro:
            'Two rings of the same model can differ in weight, karat and price, so a normal stock program that only counts pieces does not suit a gold shop. I build custom systems, in Arabic, that follow each piece by its own barcode from the day it is bought until it is sold.',
        does: [
            { title: 'A barcode for every piece', text: 'Enter the quantity once, and each ring, chain or bracelet gets its own serial number and barcode, ready to print.' },
            { title: 'Karat, weight, price and photo', text: 'Recorded for each piece, so two pieces of the same model can have different prices.' },
            { title: 'Purchases and refunds', text: 'One invoice for many items, with the supplier, the showroom and the payment type. A refund starts from the original invoice.' },
            { title: 'Sales, stock and reports', text: 'What was sold, what is still in the shop and which showroom has it.' },
        ],
        proof:
            'At Egy Codes I built the front end of a jewelry store system with serial tracking, designed in Arabic for the people who work in the shop. Its screens are below, next to the general ERP and inventory systems I worked on.',
        projects: ['jewelry', 'standard-erp', 'inventory-management-system', 'alsaad-keys'],
        stack: ['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Redux', 'Ant Design', 'Docker'],
        questions: [
            { question: 'How much does a gold shop system cost?', answer: 'My custom systems start from 40,000 EGP and are priced by module. Purchases, barcodes and stock are usually the right first version, with accounting added later.' },
            { question: 'Can the price follow the daily gold price?', answer: 'Yes, it can be built in: the weight multiplied by the price of the karat that day, plus the making charge. We agree on who enters the daily price and who may change it.' },
            { question: 'Does it work for more than one branch?', answer: 'It can. Each piece is linked to a showroom, so you can see where it is and move it between branches.' },
            { question: 'Can I move my current stock from Excel?', answer: 'Usually yes, if the file has one row for each piece. I check a sample of your file first and tell you what needs cleaning.' },
            { question: 'Is a ready-made program enough for a small shop?', answer: 'Sometimes. If you have one shop and a ready-made program covers karat, weight and barcodes, start with it. Custom software is worth paying for when the program forces you to keep a second notebook.' },
        ],
    },
    {
        slug: 'ux-designer',
        name: 'UX design',
        title: 'Freelance UI/UX Designer & Developer in Cairo',
        metaDescription:
            'Freelance UI/UX designer for hire in Cairo, Egypt, who also writes the code. User flows, interfaces and design systems for websites, dashboards and mobile apps.',
        heading: 'Freelance UI/UX designer who also builds the product',
        intro:
            'I am a freelance UI/UX designer in Cairo, Egypt. I design interfaces and then build them, so nothing gets lost between the design file and the product. I work on user flows, layouts, design systems and motion for websites, dashboards and mobile apps.',
        does: [
            { title: 'User flows', text: 'The shortest clear path from arriving to finishing a task, such as booking a session or asking for a price.' },
            { title: 'Interfaces', text: 'Layouts for desktop and phone, in light and dark themes, in English and Arabic.' },
            { title: 'Design systems', text: 'Shared colors, type and components, so new screens stay consistent and are quicker to build.' },
            { title: 'Motion', text: 'Animation that explains what changed, and that switches off for people who prefer less movement.' },
        ],
        proof:
            'The MeetnTrain organizer dashboard runs on an in-house design system with 50+ reusable components in light and dark themes. Alsaad Keys lets customers find a car key by taking a photo of it.',
        projects: ['meetntrain-dashboard', 'alsaad-keys', 'city-stores', 'kemet'],
        stack: ['Figma', 'Design systems', 'Prototyping', 'React', 'React Native', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
        questions: [
            { question: 'Can I hire you for design, development, or both?', answer: 'Any of the three. You can bring a finished design for me to build, or start with the design and have me build it afterwards.' },
            { question: 'Can you redesign one part of a product?', answer: 'Yes. A checkout, a sign-up or a single dashboard screen is often the best place to start, because the result is easy to see.' },
            { question: 'Which design tool do you use?', answer: 'Figma. In the MeetnTrain dashboard, the finished screens are checked against the Figma design.' },
        ],
    },
];

export const servicesPath = '/services';
export const servicePath = (slug: string) => `/services/${slug}`;
