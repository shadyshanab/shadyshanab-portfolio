export interface Article {
    /** /blog/[slug] */
    slug: string;
    title: string;
    description: string;
    category: string;
    /** YYYY-MM-DD */
    published: string;
    image: string;
    imageAlt: string;
    intro: string;
    sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
    /** The service page this article leads to. */
    service: string;
}

const IMG = '/assets/img/projects';

export const articles: Article[] = [
    {
        slug: 'website-cost-in-egypt',
        title: 'How much does a website cost in Egypt?',
        description:
            'Website prices in Egypt in EGP, from a landing page to a custom online store: my own price ranges, what changes the price and what to ask before you pay.',
        category: 'Web',
        published: '2026-12-28',
        image: `${IMG}/thumbs/pythonx.webp`,
        imageAlt: 'The home page of the PythonX company website',
        intro:
            'It depends on what the website has to do, but that answer does not help you plan a budget. So here are the ranges I work with as a freelance web developer in Cairo, and what moves a project up or down.',
        sections: [
            {
                heading: 'My price ranges',
                paragraphs: [
                    'These are my own starting ranges at the end of 2026, not a survey of the market. An agency with a larger team will usually charge more. The final price comes after we agree on what to build.',
                ],
                list: [
                    'Landing page, one page with a contact form: 4,000 to 8,000 EGP.',
                    'Company website, about 5 to 10 pages: 8,000 to 15,000 EGP.',
                    'Online store on WooCommerce or Shopify: 12,000 to 20,000 EGP.',
                    'Custom online store with its own admin dashboard: 25,000 to 45,000 EGP.',
                    'Booking platform, web app or ERP system: from 40,000 EGP, priced by module.',
                ],
            },
            {
                heading: 'What raises the price',
                list: [
                    'Two languages. Arabic and English means two sets of texts and a right-to-left layout.',
                    'Different kinds of users, such as retail customers and approved dealers who see different prices.',
                    'Online payment, shipping and links to other systems.',
                    'Moving a large product list from spreadsheets or an old website.',
                    'Custom design and motion instead of a ready-made theme.',
                ],
            },
            {
                heading: 'Costs that come after the launch',
                paragraphs: [
                    'The build is paid once, but a few costs repeat. Many are billed in US dollars, so the amount in pounds changes with the exchange rate.',
                ],
                list: [
                    'The domain name, paid every year.',
                    'Hosting, paid monthly or yearly.',
                    'The monthly plan, if you choose Shopify.',
                    'Payment gateway fees on each order.',
                    'Updates and new features, when you need them.',
                ],
            },
            {
                heading: 'Ready-made platform or custom build?',
                paragraphs: [
                    'If you sell a normal catalog at one price per product, start with WooCommerce or Shopify. It costs less and opens sooner.',
                    'A custom store makes sense when your way of selling does not fit the platform: wholesale prices, price requests, unusual search or a dashboard shaped around your team. Paying for that before you need it is the most common way to overspend.',
                ],
            },
            {
                heading: 'What to ask before you pay',
                list: [
                    'Will the domain and hosting be registered in my name?',
                    'Do I receive the source code at the end?',
                    'What exactly is included, and what counts as an extra?',
                    'Can I edit the texts, products and images myself?',
                    'How is the payment divided, and what do I receive at each step?',
                    'Who fixes a problem after the launch, and for how long?',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'With me, a simple website starts at about 4,000 EGP and a custom online store at about 25,000 EGP. To get a real number, write down who will use the website, what they must be able to do on it, and two or three websites you like. That is enough for a clear quote.',
                ],
            },
        ],
        service: 'web-developer',
    },
    {
        slug: 'loading-screen-hid-my-site-from-google',
        title: 'How a loading screen hid my whole site from Google',
        description:
            'My Next.js site looked fine in the browser, but its HTML held one word: Loading. How to check for the same problem, and how to fix it.',
        category: 'Next.js',
        published: '2026-12-26',
        image: `${IMG}/thumbs/digital-sales.webp`,
        imageAlt: 'A landing page built with Next.js',
        intro:
            'My portfolio had titles, descriptions and a sitemap, and it still did not show up in search. One cause was a loading screen. Next.js was building every page correctly, and one small component was throwing the result away.',
        sections: [
            {
                heading: 'What went wrong',
                paragraphs: [
                    'The site has a light and a dark theme. A component wrapped every page, waited for the browser to read the saved theme, and showed a loading screen until then.',
                    'That check only runs in a browser. When Next.js built the pages, the check had not run, so what it saved was the loading screen. Visitors never noticed, because JavaScript replaced it a moment later. Anything that reads only the HTML saw an empty page.',
                    'Google can run JavaScript, but it does so later and not always. Many other crawlers, including the ones that make link previews, do not run it at all.',
                ],
            },
            {
                heading: 'How to check your own site',
                list: [
                    'Open the page, choose View Source, and search for a sentence you can see on the screen. The Elements panel will not help, because it shows the page after JavaScript has run.',
                    'Turn JavaScript off in the browser and reload. What is left is what a simple crawler gets.',
                    'In Google Search Console, inspect the URL and look at the HTML of the crawled page.',
                ],
            },
            {
                heading: 'The fix',
                paragraphs: [
                    'Always render the page, and put the loading screen on top of it instead of in its place. The content is then in the HTML from the start, and visitors still see the same loading screen.',
                    'The theme moved to a tiny script in the head of the page. It runs before anything is drawn, so the right colors are there from the first frame.',
                ],
            },
            {
                heading: 'What to remember',
                paragraphs: [
                    'A component that shows something else until the browser is ready hides everything inside it from the HTML. Around a small widget that is fine. Around the whole site it undoes the main reason to use Next.js.',
                ],
            },
        ],
        service: 'web-developer',
    },
    {
        slug: 'erp-modules-where-to-start',
        title: 'ERP modules explained: what each one does and where to start',
        description:
            'What the main ERP modules do, how they depend on each other, and how to choose the first one to build for a school, a store or a growing company.',
        category: 'ERP',
        published: '2026-12-26',
        image: `${IMG}/lyceebalzak/dashboard.webp`,
        imageAlt: 'Dashboard of the Lycée Balzac school ERP',
        intro:
            'An ERP is one system for the work a business usually spreads over spreadsheets, paper and separate programs. I have worked on ERP products for schools, jewelry stores and general companies, and the same modules come up every time.',
        sections: [
            {
                heading: 'The main modules',
                list: [
                    'Accounting: journals, invoices, receivables and expenses. Almost every other module ends up here.',
                    'Sales: quotes, orders, invoices and returns.',
                    'Purchases: suppliers, orders and the bills that follow.',
                    'Stock: what you have, where it is, and what is running low.',
                    'HR: attendance, leave, payroll and recruitment.',
                    'Permissions: who can see, change and approve each thing.',
                    'Reports and dashboard: the totals, and what needs attention today.',
                ],
            },
            {
                heading: 'How they depend on each other',
                paragraphs: [
                    'A sale lowers the stock and creates an accounting entry. A purchase raises the stock and creates a bill. Payroll is an expense. This is why separate programs are painful: someone has to type the same fact two or three times, and the copies stop matching.',
                    'It is also why permissions should come first and not last. Adding them to finished screens means going back to every screen.',
                ],
            },
            {
                heading: 'Every industry changes something',
                paragraphs: [
                    'A school needs admissions, student records and transportation beside the accounting. A jewelry store needs to follow each piece by its own serial number, because two rings of the same model are not the same item. These details decide whether people use the system or go back to their spreadsheet.',
                ],
            },
            {
                heading: 'Where to start',
                paragraphs: [
                    'Do not start with everything. Pick the module where mistakes or repeated typing cost you the most, build it well, and let the team use it. In a store that is often stock and sales. In a company with many employees it may be attendance and payroll.',
                    'Then add the module it touches most. Each step is useful on its own, and you learn what the next one needs.',
                ],
            },
            {
                heading: 'Custom or ready-made?',
                paragraphs: [
                    'If your process is close to standard, a ready-made ERP is cheaper and quicker. Custom is worth it when the ready-made one would force you to change something that makes your business better than others.',
                ],
            },
        ],
        service: 'erp-developer',
    },
    {
        slug: 'website-or-mobile-app-first',
        title: 'Website or mobile app: which should you build first?',
        description:
            'A short guide to choosing between a website and a mobile app for a new product, with the questions that settle it and when it makes sense to build both.',
        category: 'Mobile',
        published: '2026-12-26',
        image: `${IMG}/meetntrain/web/explore.webp`,
        imageAlt: 'The Explore page of the MeetnTrain web app',
        intro:
            'Many projects begin with "we need an app". Sometimes that is right. Often a website would reach more people sooner. These are the questions I ask before choosing.',
        sections: [
            {
                heading: 'How will people find you?',
                paragraphs: [
                    'If the answer is search or shared links, start with the web. A page can appear in search results and opens with one tap. An app has to be found, installed and opened before it shows anything.',
                ],
            },
            {
                heading: 'How often will they come back?',
                paragraphs: [
                    'People keep an app they use every week. They rarely install one for something they do twice a year, and a good mobile website serves them better.',
                ],
            },
            {
                heading: 'What does it need from the phone?',
                paragraphs: [
                    'Websites can use the camera and location, and that covers more than people expect: Alsaad Keys lets customers search for a car key by photo on a normal website. Offline use, heavy 3D or VR, and reliable notifications are better in an app. Kemet, which shows Egypt\'s landmarks in VR, is an app for that reason.',
                ],
            },
            {
                heading: 'If you need both',
                list: [
                    'Build the API first, and let the website and the app share it.',
                    'Launch the one that answers the first question above.',
                    'Use React on the web and React Native on the phone, so the same people can work on both.',
                    'Build the app for iOS and Android from one codebase unless you have a strong reason not to.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'To be discovered, build a website first. To be used every day, build an app. If you are not sure, the website is the cheaper way to find out.',
                ],
            },
        ],
        service: 'mobile-app-developer',
    },
];

export const articlePath = (slug: string) => `/blog/${slug}`;
