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
        slug: 'web-developer',
        name: 'Web development',
        title: 'Web Developer in Cairo: Next.js & React',
        metaDescription:
            'Web developer in Cairo, Egypt, working with clients in the UAE and remotely. Next.js and React websites, web apps, online stores and dashboards.',
        heading: 'Web developer for Next.js and React',
        intro:
            'I build websites and web apps that load fast, rank in search and are easy to use: marketing sites, online stores, booking platforms and dashboards. I am based in Cairo, Egypt, and work with teams in Egypt and the UAE and remotely.',
        does: [
            { title: 'Websites and landing pages', text: 'Responsive pages with clear content, fast loading and search engine basics built in from the start.' },
            { title: 'Web apps', text: 'Booking, memberships, accounts and payments, with Stripe, Apple Pay, Google Pay and Tabby at checkout.' },
            { title: 'Online stores', text: 'Custom stores in Next.js, or WooCommerce and Shopify when a ready-made platform fits better.' },
            { title: 'Dashboards', text: 'Reports, tables, charts and permissions for the people who run the business every day.' },
        ],
        proof:
            'Since 2024 I have built the front end of MeetnTrain, a UAE sports platform with 700+ communities. I also built Alsaad Keys, a store in Arabic and English with 7,900+ products, from the database to deployment.',
        projects: ['meetntrain', 'alsaad-keys', 'venues', 'digital-sales'],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'TanStack Query', 'PostgreSQL', 'Stripe', 'WordPress', 'Shopify', 'AWS'],
        questions: [
            { question: 'Can you build the whole product or only the front end?', answer: 'Both. Front end is my main work, and I built Alsaad Keys end to end: storefront, admin dashboard, API, database and deployment.' },
            { question: 'Do you build websites in Arabic?', answer: 'Yes. Alsaad Keys runs in Arabic and English, including right-to-left layouts and a bilingual admin dashboard.' },
            { question: 'Can you improve a site that already exists?', answer: 'Yes. At MeetnTrain I moved a live product to a new API one area at a time, so the site kept working during the change.' },
        ],
    },
    {
        slug: 'mobile-app-developer',
        name: 'Mobile app development',
        title: 'Mobile App Developer: React Native',
        metaDescription:
            'React Native mobile app developer in Cairo, Egypt. One codebase for iOS and Android. See a VR tourism app, a local shopping app and an education news app.',
        heading: 'Mobile app developer for iOS and Android',
        intro:
            'I build mobile apps with React Native, so one codebase serves both iOS and Android. My apps so far cover tourism, local shopping and education.',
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
            { question: 'Do I need separate iOS and Android apps?', answer: 'Usually not. React Native covers both from one codebase, which is less to build and less to maintain.' },
            { question: 'Should I start with an app or a website?', answer: 'If people need to find you through search, start with the web. If they will come back often or need the camera, notifications or offline use, an app is worth it.' },
            { question: 'Can the app work with my existing system?', answer: 'Yes, if the system has an API. If it does not, the API is the first thing to build.' },
        ],
    },
    {
        slug: 'erp-developer',
        name: 'ERP development',
        title: 'ERP Developer: Custom ERP Systems in React',
        metaDescription:
            'ERP developer in Cairo, Egypt. Custom ERP systems in React for schools, jewelry stores and growing companies: accounting, sales, stock, HR and payroll.',
        heading: 'ERP developer for custom business systems',
        intro:
            'I build the ERP screens a business works in all day: accounting, sales, purchases, stock, HR and reports. I spent two years on ERP products at Egy Codes, for schools, jewelry stores and general companies.',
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
            { question: 'Is a custom ERP better than a ready-made one?', answer: 'Not always. A ready-made ERP is a good fit when your process is standard. Custom makes sense when the way you work is the advantage, such as tracking every jewelry item by serial number.' },
            { question: 'Can we start with one module?', answer: 'Yes, and I recommend it. Start with the module that costs you the most time today, then add the others around it.' },
            { question: 'Which industries have you built ERP systems for?', answer: 'Schools, jewelry stores and general trading companies, plus HR and inventory systems that work in any industry.' },
        ],
    },
    {
        slug: 'ux-designer',
        name: 'UX design',
        title: 'UX Designer & Developer for Web and Apps',
        metaDescription:
            'UX designer who also writes the code, based in Cairo, Egypt. User flows, interfaces, design systems and interaction for websites, dashboards and mobile apps.',
        heading: 'UX designer who builds what he designs',
        intro:
            'I design interfaces and then build them, so nothing gets lost between the design file and the product. I work on user flows, layouts, design systems and motion for websites, dashboards and mobile apps.',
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
            { question: 'Do you design, develop, or both?', answer: 'Both. You can bring a finished design for me to build, or start with the design and have me build it afterwards.' },
            { question: 'Can you redesign one part of a product?', answer: 'Yes. A checkout, a sign-up or a single dashboard screen is often the best place to start, because the result is easy to see.' },
            { question: 'Which design tool do you use?', answer: 'Figma. In the MeetnTrain dashboard, the finished screens are checked against the Figma design.' },
        ],
    },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}`;
