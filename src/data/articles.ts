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
        slug: 'payment-gateways-in-egypt',
        title: 'Best payment gateways in Egypt: fees, Paymob vs Kashier',
        description:
            'Paymob, Kashier, XPay, Fawry and Fawaterak compared: fees on each order, the documents they ask for, and which accept you without a commercial register.',
        category: 'E-commerce',
        published: '2026-12-31',
        image: `${IMG}/alsaad-keys/product.webp`,
        imageAlt: 'A product page in the Alsaad Keys online store',
        intro:
            'You want customers to pay by card or wallet on your website. Two questions come first: how much will it take from each order, and will it accept you without a commercial register? I checked what the companies say on their own websites at the end of December 2026.',
        sections: [
            {
                heading: 'What does a payment gateway do?',
                paragraphs: [
                    'It is the card machine of your website. The customer pays, the gateway checks the payment with the bank, takes its fee, and sends you the rest a few days later. Your store never needs to see or save the card number.',
                ],
            },
            {
                heading: 'Payment gateway fees in Egypt',
                paragraphs: ['Most of them take a percentage plus a small fixed amount from each successful payment. For local cards:'],
                list: [
                    'Kashier: 2.75% + 2 EGP, with no setup or monthly fee.',
                    'XPay: 2.5% + 2.5 EGP.',
                    'Paymob: the fee depends on your type of business, and some plans may add a monthly fee. Many websites mention 2.75% + 3 EGP, but I did not find a price on its own website, so ask for a written offer.',
                    'Fawry and Fawaterak: I did not find a clear public price. Ask them for an offer too.',
                ],
            },
            {
                heading: 'What you really pay on one order',
                paragraphs: [
                    'On a 500 EGP order, Kashier takes 15.75 EGP and XPay takes 15 EGP. On a 100 EGP order it turns around: 4.75 EGP for Kashier and 5 EGP for XPay.',
                    'So the difference is small. If you sell cheap products, look at the fixed amount. If you sell expensive ones, look at the percentage. And ask whether VAT is added to the fee: Kashier says it adds none.',
                ],
            },
            {
                heading: 'Can you get a payment gateway without a commercial register?',
                paragraphs: ['Yes, with some of them:'],
                list: [
                    'Paymob: normally asks for a commercial register, a tax card, your national ID and a bank account. If you do not have the first two, it can accept your national ID with a website that is ready and working.',
                    'XPay: says freelancers do not need a business license.',
                    'Kashier: no, unless you hold a professional license, like a doctor or a lawyer.',
                ],
            },
            {
                heading: 'Before you apply without papers',
                paragraphs: [
                    'Being accepted by a gateway does not settle your taxes. If you sell regularly, ask an accountant when you need to register. It is easier to do it early than to fix it later.',
                ],
            },
            {
                heading: 'Paymob vs Kashier: which one should you choose?',
                list: [
                    'No commercial register, but your website is ready: start with Paymob.',
                    'A registered business that wants a clear price from the first day: Kashier.',
                    'A freelancer who only needs to send a payment link: XPay, or Paymob links.',
                    'Many of your customers pay in cash: ask about Fawry. The customer gets a code and pays at a nearby shop.',
                ],
                paragraphs: ['Both Paymob and Kashier connect to Shopify and WooCommerce, so your platform should not decide this for you. If you are still choosing one, read [Shopify vs WordPress in Egypt](shopify-in-egypt-price-and-alternatives).'],
            },
            {
                heading: 'Questions to ask before you sign',
                list: [
                    'What is the fee for local cards, foreign cards, wallets and installments? Each one can be different.',
                    'When does the money reach my bank? Paymob says within 48 business hours, Kashier says 3 working days, and XPay pays twice a week.',
                    'If I refund a customer, do I get the fee back?',
                    'Is there a monthly fee or a minimum number of orders?',
                ],
            },
            {
                heading: 'Do you need one from the first day?',
                paragraphs: [
                    'Not always. If you get a few orders a week, cash on delivery and InstaPay can be enough, as long as you check each transfer yourself. Add a gateway when checking transfers starts to take your time, or when customers ask to pay by card.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'If you have your papers, ask Paymob and Kashier for a written offer and compare them on your usual order. If you do not, get your website ready and talk to Paymob or XPay. Fees and rules change, so confirm them with the company before you sign.',
                ],
            },
        ],
        service: 'online-store-developer',
        alsoFor: ['web-developer'],
    },
    {
        slug: 'free-ai-website-builder-for-business',
        title: 'Free AI website builders: are they enough for your business?',
        description:
            'What a free AI website builder gives you, what you pay for later, and when a small business in Egypt needs a developer instead.',
        category: 'Web',
        published: '2026-12-31',
        image: `${IMG}/meetntrain/web/home.webp`,
        imageAlt: 'The home page of the MeetnTrain website',
        intro:
            'You write two lines about your business, wait a minute, and a website appears. It looks good, and it is free. So why would anyone pay a developer? Sometimes they should not. Here is how to tell.',
        sections: [
            {
                heading: 'What you get for free',
                paragraphs: [
                    'You get a real first version: pages, colors, pictures and text. It is a very good way to see your idea before you spend money, and I would tell any friend to try it.',
                ],
            },
            {
                heading: 'What is usually not free',
                paragraphs: [
                    'Read the pricing page before you start. On Wix, for example, you can build the site for free, but these come with paid plans:',
                ],
                list: [
                    'Your own domain, such as yourcompany.com.',
                    'Accepting payments, which is not in the cheapest paid plan either.',
                    'More storage, and more people working on the site.',
                ],
            },
            {
                heading: 'Where AI websites go wrong',
                list: [
                    'The text could belong to any company. It says you offer quality and trust, but not what you sell, where, or for how much.',
                    'The pictures are not yours. Customers notice when the team in the photo is not real.',
                    'Arabic needs care. Check the direction of the page, the font and every sentence.',
                    'It may be hard to move. Ask if you can take the site with you when you leave the platform.',
                ],
            },
            {
                heading: 'When it is enough',
                list: [
                    'You are testing an idea and do not know yet if people want it.',
                    'You need one page with your work, your phone number and [a map](add-your-business-to-google-maps-egypt).',
                    'You have an event next week.',
                ],
            },
            {
                heading: 'When you need a developer',
                list: [
                    'You sell online, with stock, shipping and [local payment](payment-gateways-in-egypt).',
                    'Customers book, log in or follow an order.',
                    'The website must connect to a system you already use.',
                    'You depend on Google to bring customers, so speed and page structure matter.',
                ],
            },
            {
                heading: 'How to get a better result from AI',
                paragraphs: [
                    'Do not write "make me a website for a clinic". Tell it what a new employee would need to know:',
                ],
                list: [
                    'Who your customers are, and what they ask you most.',
                    'Your real services, prices and areas.',
                    'One thing you want the visitor to do: call, book or buy.',
                    'Then replace the pictures with your own, and read every line out loud.',
                ],
            },
            {
                heading: 'Do developers use AI too?',
                paragraphs: [
                    'Yes, I do. It writes much of the repeated code, and that makes the work faster and [cheaper](website-cost-in-egypt). But someone still has to decide what the website should do, test it on a real phone, and fix it when something breaks.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'Start with a free AI website if you only need to be seen. [Move to a developer](best-web-and-app-developer-in-egypt) when the website has to do a job: sell, book or connect to your work. And buy the domain in your own name from the first day, so you can move whenever you like.',
                ],
            },
        ],
        service: 'web-developer',
        alsoFor: ['online-store-developer'],
    },
    {
        slug: 'add-your-business-to-google-maps-egypt',
        title: 'How to add your business to Google Maps in Egypt',
        description:
            'Add your business to Google Search and Maps for free, step by step: the profile, verification, working from home, reviews and what helps you appear.',
        category: 'SEO',
        published: '2026-12-31',
        image: `${IMG}/meetntrain/web/venues.webp`,
        imageAlt: 'The page for sports venues on the MeetnTrain website',
        intro:
            'When someone searches for your business, Google can show a box with your phone number, photos, hours and reviews. That box is a Google Business Profile. It is free, and I set one up for my own work. These are the steps.',
        sections: [
            {
                heading: 'What you need before you start',
                list: [
                    'A Google account that belongs to you, not to an employee or an agency.',
                    'The name of your business, exactly as customers know it.',
                    'A phone number you can answer.',
                    'A few real photos of your place or your work.',
                ],
            },
            {
                heading: '1. Add your business',
                paragraphs: [
                    'Sign in, open google.com/business and write your business name. If it already appears, claim it. If not, add it and choose the category closest to what you do. The category matters, so choose "Dentist" and not just "Clinic" if you are a dentist.',
                ],
            },
            {
                heading: '2. Address or service area?',
                paragraphs: [
                    'If customers come to you, write the full address and check the pin on the map. If you go to them, or you work from home, do not show your address. Choose the cities or areas you serve instead. A rented mailing address where you do not really work is against the rules of Google.',
                ],
            },
            {
                heading: '3. Verify your business',
                paragraphs: [
                    'Google wants to know that the business is real and that it is yours. It chooses the method, and you cannot change it. It may be a phone call, a text message, an email or a video. If it asks for a video, show the street, the sign, your tools or anything that proves you work there.',
                ],
            },
            {
                heading: '4. Complete the profile',
                list: [
                    'Real opening hours, including holidays.',
                    'Your services, one by one, in words customers use.',
                    'A link to your website, and the same phone number in both places.',
                    'New photos from time to time.',
                ],
            },
            {
                heading: '5. Ask for reviews the right way',
                paragraphs: [
                    'Send the review link to customers when they are happy, right after the work is done. Reply to every review, the bad ones too, in your own words. Do not buy reviews and do not offer a gift for them. Google can remove them.',
                ],
            },
            {
                heading: 'How does Google choose who appears first?',
                paragraphs: [
                    'Google names three things, and says you can improve your place with a complete profile and good reviews:',
                ],
                list: [
                    'Relevance: does your profile match what the person searched for?',
                    'Distance: how far are you from them?',
                    'Prominence: how well known are you, from reviews and links to your website?',
                ],
            },
            {
                heading: 'My business does not appear. Why?',
                list: [
                    'It is not verified yet, or your edits are still under review.',
                    'You are searching for a general word like "restaurant" and there are many stronger places near you. Search for your exact name first.',
                    'The profile was suspended. Open it and read the message, then fix the reason before you appeal.',
                    'You are looking from your own account. Try a private window.',
                ],
            },
            {
                heading: 'Do you still need a website?',
                paragraphs: [
                    'The profile brings people to your door. A website answers the questions that come after: what exactly do you do, how much is it, and who have you worked with? If your budget is small, start with the profile, because it is free, and add [a simple website](free-ai-website-builder-for-business) next.',
                ],
            },
        ],
        service: 'web-developer',
    },
    {
        slug: 'shopify-in-egypt-price-and-alternatives',
        title: 'Shopify in Egypt: price, fees and Shopify vs WordPress',
        description:
            'What Shopify costs in Egypt at the end of 2026, the extra fee on each order, and how it compares with WordPress (WooCommerce) and Salla.',
        category: 'E-commerce',
        published: '2026-12-31',
        image: `${IMG}/clara/products.webp`,
        imageAlt: 'Products in the Clara store, built on Shopify',
        intro:
            'I have built stores on Shopify and on WooCommerce, and clients always ask which one is better. The honest answer is that both are good. What changes is what you pay, and who fixes things when they break.',
        sections: [
            {
                heading: 'Shopify price in Egypt',
                paragraphs: [
                    'Shopify charges in US dollars, so the amount in pounds moves with the exchange rate. These were the prices on its Egypt page at the end of December 2026:',
                ],
                list: [
                    'Basic: 27 dollars a month, or 19 dollars a month if you pay for the year.',
                    'There is a short free trial, and often a cheap offer for the first months. Look at the price after the offer.',
                    'Paid themes and apps are extra. A few small apps can cost more than the plan itself.',
                ],
            },
            {
                heading: 'The fee many people miss',
                paragraphs: [
                    'Shopify has its own payment service, but Egypt is not on its list of supported countries. So you connect [a local payment gateway](payment-gateways-in-egypt), such as Paymob or Kashier, and Shopify adds its own fee for that: 2% on the Basic plan.',
                    'On a 500 EGP order paid by card, that is 10 EGP for Shopify, and then the fee of the gateway on top. Put both in your price before you start.',
                ],
            },
            {
                heading: 'WordPress with WooCommerce',
                paragraphs: [
                    'The software is free. You pay for hosting, the domain, and sometimes a theme or a plugin. WooCommerce does not take a percentage from your orders.',
                    'The other side is that you look after it: updates, backups and security. If nobody does that, the store will slow down or break one day, usually on a busy one.',
                ],
            },
            {
                heading: 'And Salla?',
                paragraphs: [
                    'Salla is easy and fully Arabic, and it is popular in Saudi Arabia. It has a free plan, but online payment starts from the Plus plan at 990 Saudi riyals a year. Its help center lists the Gulf countries and not Egypt, so if your customers are in Egypt, ask Salla about local payment and shipping before you subscribe.',
                ],
            },
            {
                heading: 'Shopify vs WordPress vs Salla: which one fits you?',
                list: [
                    'You want to open quickly and not think about technical things: Shopify.',
                    'You want lower monthly costs and more control, and you have someone to maintain it: WooCommerce.',
                    'You sell mainly in Saudi Arabia: Salla.',
                    'Your prices or steps are unusual, such as dealer prices or approval before buying: [a custom store](how-to-start-an-online-store-in-egypt).',
                ],
            },
            {
                heading: 'Can you move later?',
                paragraphs: [
                    'Yes, products and customers can be moved. What usually does not move is the design, the apps and the page addresses. Changing addresses without redirects can lose the visitors who come from Google, so plan the move and do not do it in your busy season.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'For a first store with normal products, start with Shopify if you value your time, or WooCommerce if you value lower costs and have help. Do not spend a month choosing. Good photos and clear prices will affect your sales more than the platform.',
                ],
            },
        ],
        service: 'online-store-developer',
        alsoFor: ['web-developer'],
    },
    {
        slug: 'publish-app-on-google-play-and-app-store',
        title: 'How to publish an app on Google Play and the App Store: cost',
        description:
            'The cost of publishing an app on Google Play and the App Store, the 12 testers rule, the papers you need, and the common reasons an app is rejected.',
        category: 'Mobile',
        published: '2026-12-31',
        image: `${IMG}/thumbs/news-app.webp`,
        imageAlt: 'Three screens of a news mobile app',
        phones: { color: '#1f3b57', screens: [`${IMG}/news-app/articles.webp`, `${IMG}/news-app/home.webp`, `${IMG}/news-app/story.webp`] },
        intro:
            'The app is finished and works on your phone. Now it has to reach everyone else. This last step is not hard, but it takes longer than most people expect, so know the rules before you promise anyone a launch date.',
        sections: [
            {
                heading: 'How much does it cost?',
                list: [
                    'Google Play: 25 US dollars, paid once.',
                    'App Store: 99 US dollars every year. If you stop paying, the app leaves the store.',
                    'You pay for the account and not for each app, so a second app costs nothing more. Building the app is a separate cost: see [app development cost in Egypt](app-development-cost-in-egypt).',
                ],
            },
            {
                heading: 'Personal account or company account?',
                paragraphs: [
                    'The name on the account is what users see under your app. If the app belongs to a company, open a company account.',
                    'Apple asks companies for a D-U-N-S number, a free business number that proves the company exists, and for a working website with an email on the same domain. Start this early, because it can take time.',
                ],
            },
            {
                heading: 'The Google Play rule that delays people',
                paragraphs: [
                    'If you open a new personal account, Google does not let you publish straight away. At least 12 people must join a test of your app and stay in it for 14 days in a row. Only then can you ask to publish.',
                    'So with a personal account, add at least three weeks to your plan. Invite more than 12 people, because some will leave.',
                ],
            },
            {
                heading: 'What to prepare',
                list: [
                    'The app icon and clear screenshots.',
                    'A short description that says what the app does in the first line.',
                    'A privacy policy on a web page.',
                    'Answers about the data you collect. They must match what the app really does.',
                    'A test username and password for the reviewer, if the app needs a login.',
                ],
            },
            {
                heading: 'Steps on Google Play',
                list: [
                    'Open the account, pay, and confirm your identity.',
                    'Create the app and fill in the store page.',
                    'Upload the app and run the closed test.',
                    'Ask for production access, then send the app for review.',
                ],
            },
            {
                heading: 'Steps on the App Store',
                list: [
                    'Join the Apple Developer Program.',
                    'Upload the app from a Mac or a cloud build service.',
                    'Test it with a few people through TestFlight.',
                    'Send it for review, and answer quickly if the reviewer asks something.',
                ],
            },
            {
                heading: 'Common reasons for rejection',
                list: [
                    'The app crashes, or has empty pages and buttons that do nothing.',
                    'The reviewer cannot log in.',
                    'The app is only a website inside a frame.',
                    'Users can create an account but cannot delete it.',
                    'Digital content is sold outside the payment system of the store, where its rules do not allow that.',
                ],
            },
            {
                heading: 'Who should own the account?',
                paragraphs: [
                    'You. Not [your developer](best-web-and-app-developer-in-egypt). Open it with your email and your card, then invite the developer to it. If you stop working together, your app, your users and your reviews stay with you.',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'Keep 124 dollars ready for the first year, open the accounts in your name while the app is still being built, and find your testers early. A rejection is normal and not the end. Read the reason, fix it and send it again.',
                ],
            },
        ],
        service: 'mobile-app-developer',
    },
    {
        slug: 'free-erp-odoo-or-custom-egypt',
        title: 'ERP software in Egypt: free, Odoo or custom?',
        description:
            'Is there a really free ERP? Odoo prices in Egypt at the end of 2026, what ERPNext costs you, and when a custom ERP system makes sense.',
        category: 'ERP',
        published: '2026-12-31',
        image: `${IMG}/lyceebalzak/purchases.webp`,
        imageAlt: 'The purchases screen of the Lycée Balzac school ERP',
        intro:
            'Many people search for a free ERP. Free ones do exist, and some are very good. But the program is only one part of the cost. The rest is the time it takes to make it fit your work, and that part is never free.',
        sections: [
            {
                heading: 'What does "free" mean here?',
                list: [
                    'Free with limits: you use part of the system, and pay when you need more.',
                    'Open source: the program is free, and you pay for the server and for someone to run it.',
                    'A copied "activated" program: stay away from it. You are putting your accounts and your customers in a file from someone you do not know.',
                ],
            },
            {
                heading: 'Odoo price in Egypt',
                paragraphs: [
                    'Odoo publishes a price for Egypt in US dollars. At the end of December 2026 it was:',
                ],
                list: [
                    'One app: free, with unlimited users. Good if you need only one thing, such as invoices.',
                    'Standard, all apps: 8.95 dollars per user each month when you pay yearly, with a discount to 7.25 in the first year.',
                    'Custom: 16.40 dollars per user each month when you pay yearly, or 13.40 in the first year. You need it for several companies or for connecting other systems.',
                ],
            },
            {
                heading: 'A quick calculation',
                paragraphs: [
                    'Ten employees on Standard is about 90 dollars a month after the first year. Setting it up is separate: moving your data, changing reports and training people. Ask for that price in writing, because it can be more than the subscription.',
                ],
            },
            {
                heading: 'ERPNext: the open source choice',
                paragraphs: [
                    'ERPNext covers accounting, stock, sales and purchases, and you can install it on your own server without paying for each user. It suits a company that has a technical person. If you do not have one, count the cost of support before you call it free.',
                ],
            },
            {
                heading: 'When is a custom ERP worth it?',
                paragraphs: [
                    'I build ERP systems, and I still tell some people to use a ready one. Custom makes sense when your work is really different. A jewelry store follows each piece by weight and serial number. A school has admissions, classes and fees. When a ready program makes your team keep a second sheet in Excel, that is the sign.',
                ],
            },
            {
                heading: 'Questions to ask any ERP company',
                list: [
                    'Does it connect to the Egyptian e-invoice system, and is that included in the price?',
                    'Can I export all my data if I leave?',
                    'Who will train my team, and for how many days?',
                    'Is the Arabic good in the screens and in the printed invoices?',
                    'What happens if the internet goes down in the branch?',
                ],
            },
            {
                heading: 'Free, Odoo or custom: which one?',
                list: [
                    'One or two people, simple invoices: a free plan or even a good spreadsheet.',
                    'A growing company with normal steps: Odoo, or ERPNext if you have a technical person.',
                    'Work that no ready program understands: custom, [starting with one module](erp-modules-where-to-start).',
                ],
            },
            {
                heading: 'The short answer',
                paragraphs: [
                    'Try a ready system first, with your real data and for two weeks. If your team can work with it, keep it. If they keep going back to Excel, write down why. That list is the best start for a custom system, and it will save you money when you ask for a price.',
                ],
            },
        ],
        service: 'erp-developer',
    },
    {
        slug: 'app-development-cost-in-egypt',
        title: 'How much does it cost to build a mobile app in Egypt?',
        description:
            'App development cost in Egypt in EGP: my price ranges from a simple app to VR, what companies charge, the store fees and how to bring the cost down.',
        category: 'Mobile',
        published: '2026-12-29',
        updated: '2026-12-31',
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
                    '[Google Play](publish-app-on-google-play-and-app-store): 25 US dollars, paid once.',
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
        updated: '2026-12-31',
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
                    'Many customers in Egypt still prefer cash on delivery, so plan for it from the first day, and for the orders that come back. For cards and wallets you need [a local payment gateway](payment-gateways-in-egypt), such as Paymob or Fawry. Ask it early which documents it needs from your business and what it charges for each order, because approval can take longer than building the store.',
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
        updated: '2026-12-31',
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
                    'If your process is close to standard, [a ready-made ERP](free-erp-odoo-or-custom-egypt) is cheaper and quicker. Custom is worth it when the ready-made one would force you to change something that makes your business better than others.',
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
