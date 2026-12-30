import { pythonXList } from '@/image-cloudinary-urls/projectsUrlsList';

export interface Article {
    /** /blog/[slug] */
    slug: string;
    title: string;
    description: string;
    category: string;
    /** YYYY-MM-DD */
    published: string;
    /** YYYY-MM-DD, when the texts changed after that. */
    updated?: string;
    image: string;
    imageAlt: string;
    /** Phone screens shown in place of the image, for articles about apps. */
    phones?: { color: string; screens: string[] };
    intro: string;
    sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
    /** The service page this article leads to. */
    service: string;
    /** Other service pages it is useful to. */
    alsoFor?: string[];
}

const IMG = '/assets/img/projects';

export const articles: Article[] = [
    {
        slug: 'app-development-cost-in-egypt',
        title: 'How much does it cost to build a mobile app in Egypt?',
        description:
            'App development cost in Egypt in EGP: my price ranges from a simple app to VR, what companies charge, the store fees and how to bring the cost down.',
        category: 'Mobile',
        published: '2026-12-29',
        image: `${IMG}/thumbs/kemet.webp`,
        imageAlt: 'Three screens of the Kemet VR mobile app',
        phones: { color: '#80572f', screens: [`${IMG}/kemet/place.webp`, `${IMG}/kemet/home.webp`, `${IMG}/kemet/folklore.webp`] },
        intro:
            'Search for this and you will find answers that are millions of pounds apart. They are not all wrong. They describe very different apps, and very different companies. Here are my own prices as a freelancer, what companies publish, and how to work out where your app belongs.',
        sections: [
            {
                heading: 'App prices in Egypt: my ranges in EGP',
                paragraphs: [
                    'I am a freelance developer in Cairo, and these are my own starting ranges at the end of 2026, for one React Native app that runs on iOS and Android. The final price comes after we agree on what to build.',
                ],
                list: [
                    'Content app, such as news, courses or a catalog: 15,000 to 25,000 EGP.',
                    'App with accounts, orders or bookings, and an admin dashboard: 30,000 to 60,000 EGP.',
                    'App for several kinds of users, such as customer, driver and shop: from 60,000 EGP.',
                    'App with an unusual feature, such as VR or 360 tours: 60,000 to 90,000 EGP.',
                ],
            },
            {
                heading: 'Why AI has lowered the price',
                paragraphs: [
                    'AI agents now write much of the repeated code: forms, lists, the first version of a screen. I use them, so an app with a feature like VR costs less today than it did a few years ago, when all of it was written by hand.',
                    'They do not decide what the app should do, test it on real phones or answer for it when a payment fails. That is what you are still paying for, so be careful with a price that seems too low to include it.',
                ],
            },
            {
                heading: 'What companies publish',
                paragraphs: [
                    'I checked these pages at the end of 2026. Both are written by companies that sell app development, so read them as asking prices, not as a survey. A company also pays for an office, managers and a sales team, and a large project may need them.',
                ],
                list: [
                    'ToXSL: 300,000 to 400,000 EGP for a simple app, 400,000 to 500,000 for medium and 500,000 to 700,000 for complex.',
                    'Appinventiv: from 2 million to more than 25 million EGP.',
                ],
            },
            {
                heading: 'What changes the price most',
                list: [
                    'The part nobody sees: the server, the database and the dashboard. An app with orders or bookings needs all three.',
                    'The number of user types. A delivery app such as Talabat is really three apps, for the customer, the driver and the restaurant.',
                    'One codebase or two. React Native covers iOS and Android together, while two native apps mean building most things twice.',
                    'Online payment, maps, live tracking and chat.',
                    'Arabic and English together, with both directions.',
                ],
            },
            {
                heading: 'Fees you pay yourself',
                paragraphs: ['These are not part of the developer\'s price, and the accounts should be in your name.'],
                list: [
                    'Google Play: 25 US dollars, paid once.',
                    'Apple Developer Program: 99 US dollars every year.',
                    'Hosting for the server and database, monthly or yearly.',
                    'Payment gateway fees, and SMS messages if you confirm phone numbers.',
                    'Updates, because iOS and Android change every year.',
                ],
            },
            {
                heading: 'How to pay less without a worse app',
                list: [
                    'Launch with the one task people will open the app for, and leave the rest for the second version.',
                    'Start with one city or one branch.',
                    'Ask whether a website would do the job first. It costs less and needs no store approval.',
                    'Bring your texts, logo and photos ready.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'With me, a simple app starts at about 15,000 EGP, and one with orders and a dashboard at about 30,000 EGP. The cost depends less on the screens you see than on what runs behind them. Write down who will use the app, the three things each of them must be able to do, and one app that looks like yours. Send me that and I will reply with a price for the first version, or tell you that you do not need an app yet.',
                ],
            },
        ],
        service: 'mobile-app-developer',
        alsoFor: ['software-engineer'],
    },
    {
        slug: 'how-to-start-an-online-store-in-egypt',
        title: 'How to start an online store in Egypt, step by step',
        description:
            'How to create an online store in Egypt: choosing Shopify, WooCommerce or a custom store, payment and cash on delivery, shipping, and what it costs in EGP.',
        category: 'E-commerce',
        published: '2026-12-29',
        image: `${IMG}/alsaad-keys/shop.webp`,
        imageAlt: 'The shop page of the Alsaad Keys online store, with car remotes and filters',
        intro:
            'Opening a store is the easy part. The hard part is choosing a setup that suits the way you sell, so that you do not rebuild it after six months. These are the steps I go through with a client.',
        sections: [
            {
                heading: '1. Write down how you sell today',
                paragraphs: [
                    'Do all customers pay the same price? Do they know the name of what they want? Do they ask on WhatsApp before they buy? The answers decide the platform more than the design does.',
                ],
            },
            {
                heading: '2. Choose the platform',
                list: [
                    'Shopify: the quickest to open and the easiest to run. You pay a monthly plan in dollars.',
                    'WooCommerce: no monthly plan, and more freedom. You are responsible for hosting, updates and security.',
                    'A custom store: when your prices, search or approval steps do not fit either of them.',
                ],
            },
            {
                heading: '3. Payment and cash on delivery',
                paragraphs: [
                    'Many customers in Egypt still prefer cash on delivery, so plan for it from the first day, and for the orders that come back. For cards and wallets you need a local payment gateway, such as Paymob or Fawry. Ask it early which documents it needs from your business and what it charges for each order, because approval can take longer than building the store.',
                ],
            },
            {
                heading: '4. Shipping',
                list: [
                    'Set a clear price for each governorate, and show it before the last step.',
                    'Ask the shipping company how it collects cash and how soon it pays you.',
                    'Write the return policy in simple words, and link to it from every product.',
                ],
            },
            {
                heading: '5. Products people can find',
                paragraphs: [
                    'Good photos, a clear name and a real description in Arabic do more than any animation. Use the words your customers type, not the code from the supplier.',
                ],
            },
            {
                heading: 'A real example: Alsaad Keys',
                paragraphs: [
                    'Alsaad Keys sells car keys and remotes, with 7,900+ products that look almost the same. Dealers have their own prices, which other customers must never see, and many buyers do not know the name of what they need. A ready-made store did not fit, so I built a custom one: customers can search by photographing the key, dealer prices appear only after approval, and price requests open in WhatsApp.',
                    'Most stores do not need this. If yours sells clothes at one price each, a ready-made platform is the better choice.',
                ],
            },
            {
                heading: 'What an online store costs in Egypt',
                paragraphs: ['These are my own starting ranges at the end of 2026.'],
                list: [
                    'Store on WooCommerce or Shopify: 12,000 to 20,000 EGP.',
                    'Custom store with its own admin dashboard: 25,000 to 35,000 EGP.',
                    'Paid separately: the domain, hosting or the Shopify plan, and payment gateway fees.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'Start with a ready-made platform, a few products with good photos, cash on delivery and one shipping company. Move to a custom store when the way you sell, not the way it looks, stops fitting.',
                ],
            },
        ],
        service: 'online-store-developer',
        alsoFor: ['web-developer'],
    },
    {
        slug: 'best-web-and-app-developer-in-egypt',
        title: 'How to choose the best web or app developer in Egypt',
        description:
            'How to find the best web developer, app developer or software engineer in Egypt: where to look, what to check in their work, and the warning signs.',
        category: 'Hiring',
        published: '2026-12-29',
        image: `${IMG}/alsaad-keys/home.webp`,
        imageAlt: 'The home page of the Alsaad Keys online store',
        intro:
            'There is no official ranking of the best developer or software engineer in Egypt, and any list that claims one is usually an advertisement. I am a freelance engineer in Cairo myself, so I will not rank anyone here, me included. This is how I would choose if I were the one paying.',
        sections: [
            {
                heading: 'Start with the kind of engineer you need',
                paragraphs: ['The best person for a mobile app may be the wrong one for an accounting system. Match the work first, then compare people.'],
                list: [
                    'An app people install from a store: a mobile app engineer or app developer.',
                    'A website, online store or booking platform: a web engineer or web developer.',
                    'A system your staff use all day, or several products sharing one database: a software engineer or software developer.',
                ],
            },
            {
                heading: 'Where to find developers in Egypt',
                paragraphs: ['A list of phone numbers tells you nothing about the work, so start where you can see it.'],
                list: [
                    'Mostaql and Khamsat, for projects in Arabic, with reviews from earlier clients.',
                    'Upwork, for longer projects, with rates and job history on each profile.',
                    'LinkedIn, to check where someone has worked and to message them directly.',
                    'The bottom of a website or the store page of an app you like. The developer is often named there.',
                    'Someone you trust who had similar work done. Ask what happened after the launch, too.',
                ],
            },
            {
                heading: 'The best app engineer in Cairo or Egypt: what to check',
                list: [
                    'Ask to hold a phone with one of their apps on it, or to see a screen recording. Screenshots of a design are not an app.',
                    'Ask whether they build for iOS and Android from one codebase, and what that means for your app.',
                    'Ask who will own the App Store and Google Play accounts. It should be you.',
                    'Ask what the app does with a slow connection, because many of your users will have one.',
                ],
            },
            {
                heading: 'The best web engineer in Cairo or Egypt: what to check',
                list: [
                    'Open their websites on your own phone, on mobile data. If they are slow for you, yours will be slow for your customers.',
                    'Search for one of their websites on Google. If it does not appear even by name, ask why.',
                    'If you need Arabic, look at a page they built from right to left. Problems show quickly in menus, forms and numbers.',
                    'Ask how you will change texts and products by yourself after the launch.',
                ],
            },
            {
                heading: 'The best software developer in Cairo or Egypt: what to check',
                list: [
                    'Ask about a system they built that is in daily use, and what they would do differently now.',
                    'Ask how they handle permissions, backups and mistakes in the data.',
                    'Explain one of your real problems and listen. A good developer asks about your work before naming a technology.',
                    'Ask for a first version that is useful by itself, instead of one delivery at the very end.',
                ],
            },
            {
                heading: 'Freelancer or web design company?',
                paragraphs: [
                    'A freelancer usually costs less, and you talk directly to the person who writes the code. The risk is that everything depends on one person, so agree early on who holds the source code and passwords.',
                    'The best web design or software company in Egypt for you is not always the biggest one. A company suits a project that needs several specialists at once, or support around the clock. Ask who will actually do the work, because it is often not the person in the meeting.',
                ],
            },
            {
                heading: 'Warning signs',
                list: [
                    'A fixed price before asking what you need.',
                    'A promise of first place on Google by a certain date. Nobody controls that.',
                    'Work they cannot show you and cannot explain.',
                    'A domain, hosting or store account registered in their name.',
                    'Full payment in advance, with no steps in between.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'The best engineer for you has built something close to what you need, can show it working, explains it in words you understand and leaves you owning everything. Talk to two or three people with the same short description, and compare their questions as well as their prices.',
                    'If you want me to be one of them, my projects are on this website, and you can send me the same description.',
                ],
            },
        ],
        service: 'mobile-app-developer',
        alsoFor: ['web-developer', 'software-engineer'],
    },
    {
        slug: 'website-cost-in-egypt',
        title: 'Website design prices in Egypt: how much does a website cost?',
        description:
            'Website prices in Egypt in EGP, from a landing page to a custom online store: my own price ranges, what changes the price and what to ask before you pay.',
        category: 'Web',
        published: '2026-12-28',
        updated: '2026-12-29',
        image: pythonXList[0],
        imageAlt: 'The home page of the PythonX company website',
        intro:
            'It depends on what the website has to do, but that answer does not help you plan a budget. So here are the ranges I work with as a freelance web developer in Cairo, and what moves a project up or down.',
        sections: [
            {
                heading: 'Website prices in Egypt: my ranges in EGP',
                paragraphs: [
                    'These are my own starting ranges at the end of 2026, not a survey of the market. An agency with a larger team will usually charge more. The final price comes after we agree on what to build.',
                ],
                list: [
                    'Landing page, one page with a contact form: 4,000 to 8,000 EGP.',
                    'Company website, about 5 to 10 pages: 8,000 to 15,000 EGP.',
                    'Online store on WooCommerce or Shopify: 12,000 to 20,000 EGP.',
                    'Custom online store with its own admin dashboard: 25,000 to 35,000 EGP.',
                    'Booking platform, web app or ERP system: from 40,000 EGP, priced by module.',
                ],
            },
            {
                heading: 'What raises the cost of a website',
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
        alsoFor: ['online-store-developer'],
    },
    {
        slug: 'loading-screen-hid-my-site-from-google',
        title: 'How a loading screen hid my whole site from Google',
        description:
            'My Next.js site looked fine in the browser, but its HTML held one word: Loading. How to check for the same problem, and how to fix it.',
        category: 'Next.js',
        published: '2026-12-26',
        image: `${IMG}/digital-sales/industries.webp`,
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
