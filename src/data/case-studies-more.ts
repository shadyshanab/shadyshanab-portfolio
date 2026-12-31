import type { CaseStudy } from '@/types/project';

// Written from the screenshots and the live sites: only what they show. Arabic: ar/case-studies.ts
const IMG = '/assets/img/projects';
const thumb = (id: string) => `${IMG}/thumbs/${id}.webp`;

export const digitalSalesCaseStudy: CaseStudy = {
    tagline: 'A company website for a digital transformation and e-commerce business, built with Next.js.',
    role: 'Front End Developer',
    challenge: [
        'A company that sells services has nothing to put in a basket. Its website has to explain what it does, show who it works with and give visitors an easy way to ask for a price.',
        'Digital Sales works with brands in several industries, so the site lets visitors start from their own field, then see the steps of the work and get in touch.',
    ],
    stats: [
        { value: '4', label: 'industries: beauty, food, personal care and fashion' },
        { value: '4', label: 'steps of the work, from discovery to technology' },
        { value: '6', label: 'sections in the main menu' },
    ],
    features: [
        { title: 'Industries', text: 'A gallery of brands that can be filtered by field, such as fashion or personal care.' },
        { title: 'How the work goes', text: 'Tabs for discovery, market assessment, commercial agreement and technology mapping.' },
        { title: 'Partners and clients', text: 'One section switches between the partner network and the clients.' },
        { title: 'Quote request', text: 'A short form with a name, an email and the service the visitor needs.' },
    ],
    engineering: [
        { title: 'Built with Next.js', text: 'The pages have their own title and description for search engines.' },
        { title: 'Movement with a purpose', text: 'Industries turn in a 3D carousel, and the dots at the side show the position.' },
        { title: 'Content in tabs', text: 'Long information is split into tabs, so the page stays short.' },
        { title: 'One visual style', text: 'The same colors, buttons and skyline shape repeat across the sections.' },
    ],
    stack: ['Next.js', 'React', 'JavaScript'],
    screens: [
        { src: `${IMG}/digital-sales/screens/home.webp`, title: 'Home', caption: 'The offer and two ways to start, at the top of the page.' },
        { src: `${IMG}/digital-sales/screens/industries.webp`, title: 'Industries', caption: 'Each card shows a field and the brands in it.' },
        { src: `${IMG}/digital-sales/screens/brand-gallery.webp`, title: 'Brand gallery', caption: 'Filter the work by industry.' },
        { src: `${IMG}/digital-sales/screens/work-steps.webp`, title: 'Work steps', caption: 'Each tab explains one step.' },
        { src: `${IMG}/digital-sales/screens/partners.webp`, title: 'Partners', caption: 'Partners and clients in one place.' },
        { src: `${IMG}/digital-sales/screens/quote-form.webp`, title: 'Quote form', caption: 'Three fields to ask for a price.' },
        { src: `${IMG}/digital-sales/screens/services.webp`, title: 'Services', caption: 'Service cards in a slider.' },
        { src: `${IMG}/digital-sales/screens/about.webp`, title: 'About', caption: 'Who the company is.' },
        { src: `${IMG}/digital-sales/screens/what-we-do.webp`, title: 'What we do', caption: 'Four tabs and a button to book a meeting.' },
        { src: `${IMG}/digital-sales/screens/projects.webp`, title: 'Projects', caption: 'A gallery of past work.' },
        { src: `${IMG}/digital-sales/screens/counters.webp`, title: 'Counters', caption: 'A section for the company numbers, shown here with placeholder values.' },
    ],
    screensNote: 'Some texts on the site are still placeholders.',
};

export const inventoryCaseStudy: CaseStudy = {
    tagline: 'Stock, sales, purchases, clients and suppliers for a small business, in Arabic and English.',
    role: 'Web Developer',
    challenge: [
        'Small businesses often keep their stock in a notebook or a spreadsheet. Sales are written in one place, purchases in another, and nobody is sure what is left in the store.',
        'This system keeps items, stores, clients, suppliers, sales and purchases together, without the size and cost of a full ERP.',
    ],
    stats: [
        { value: '6', label: 'areas: clients, suppliers, stores, items, sales and purchases' },
        { value: '2', label: 'languages, Arabic and English' },
    ],
    features: [
        { title: 'Sales', text: 'Choose the client and the date, then add the items with a price and a quantity.' },
        { title: 'Purchases', text: 'The same steps for suppliers, so there is only one screen to learn.' },
        { title: 'Items and stores', text: 'Keep the list of items and the stores that hold them.' },
        { title: 'Clients and suppliers', text: 'Names, phones and addresses, with the user who added each one.' },
    ],
    engineering: [
        { title: 'Edit inside the table', text: 'Rows are added and changed in place, without opening another page.' },
        { title: 'Totals calculated for you', text: 'The line total comes from the price and the quantity.' },
        { title: 'Two reading directions', text: 'The menu and the tables turn around when the language changes.' },
        { title: 'Item search', text: 'Items are picked from a list that can be searched while an invoice is written.' },
    ],
    stack: ['Next.js', 'React', 'Ant Design'],
    screens: [
        { src: `${IMG}/inventory/screens/clients.webp`, title: 'Clients', caption: 'The client list in English.' },
        { src: `${IMG}/inventory/screens/new-sale.webp`, title: 'New sale', caption: 'Pick an item and enter its price and quantity.' },
        { src: `${IMG}/inventory/screens/purchase.webp`, title: 'Purchase', caption: 'A supplier invoice with its total.' },
        { src: `${IMG}/inventory/screens/arabic.webp`, title: 'Arabic', caption: 'A new client added inside the table.' },
        { src: `${IMG}/inventory/screens/login.webp`, title: 'Login', caption: 'The first screen of the system.' },
    ],
    screensNote: 'Screenshots show the real interface with sample data.',
    relatedHeading: 'More business systems',
    related: [
        { id: 'standard-erp', title: 'Standard ERP', text: 'Accounts, stock, purchases and sales together.', image: thumb('standard-erp') },
        { id: 'jewelry', title: 'Jewelry System', text: 'Every piece followed by its own barcode.', image: thumb('jewelry') },
    ],
};

export const standardErpCaseStudy: CaseStudy = {
    tagline: 'An ERP that connects accounts, stock, purchases and sales for a trading company.',
    role: 'Front End Developer',
    challenge: [
        'Every sale and every purchase ends up in the accounts. When invoices and accounts live in separate programs, someone has to type the same numbers twice and look for the difference at the end of the month.',
        'Standard ERP puts them in one system, on top of a chart of accounts that each company sets up for itself. I built its front end at Egy Codes.',
    ],
    stats: [
        { value: '4', label: 'main areas: journals, stock, purchases and sales' },
        { value: '2', label: 'languages for names: Arabic and English' },
        { value: '2', label: 'amounts on each entry: actual and native currency' },
    ],
    features: [
        { title: 'Journals', text: 'Receivables and payables with credit and debit lines, exchange rates and totals.' },
        { title: 'Chart of accounts', text: 'Accounts in levels, each linked to a financial statement, a type and a nature.' },
        { title: 'Purchases and sales', text: 'Invoices, refunds and reports for both sides of the business.' },
        { title: 'Price lists', text: 'Create a list from an older one and apply a discount to its items.' },
    ],
    engineering: [
        { title: 'Entries with many lines', text: 'Credit and debit lines are edited beside a table that keeps the totals in view.' },
        { title: 'Cost centers', text: 'Each line can carry a cost center, a job order and an account analysis.' },
        { title: 'Amounts in words', text: 'The amount of a journal is also written out in Arabic words.' },
        { title: 'Checked while typing', text: 'Each field shows if it is right before the form is sent.' },
    ],
    stack: ['React', 'JavaScript', 'Ant Design', 'React Query'],
    screens: [
        { src: `${IMG}/standard-erp/screens/receivable.webp`, title: 'Receivable', caption: 'Credit and debit lines with cost centers and totals.' },
        { src: `${IMG}/standard-erp/screens/chart-of-accounts.webp`, title: 'Chart of accounts', caption: 'Assets, liabilities, expenses and revenue in levels.' },
        { src: `${IMG}/standard-erp/screens/new-account.webp`, title: 'New account', caption: 'The parent account stays in view while a new one is added.' },
        { src: `${IMG}/standard-erp/screens/new-price-list.webp`, title: 'New price list', caption: 'Items brought from an older list, with a new discount.' },
        { src: `${IMG}/standard-erp/screens/all-receivables.webp`, title: 'All receivables', caption: 'Amounts in numbers and in words.' },
        { src: `${IMG}/standard-erp/screens/price-lists.webp`, title: 'Price lists', caption: 'Every list, ready to view or edit.' },
        { src: `${IMG}/standard-erp/screens/price-list-items.webp`, title: 'Price list items', caption: 'Each item with its price and discount.' },
        { src: `${IMG}/standard-erp/screens/login.webp`, title: 'Login', caption: 'The first screen of the system.' },
    ],
    screensNote: 'Screenshots show the real interface with sample data.',
    relatedHeading: 'More business systems',
    related: [
        { id: 'lycee-balzak-erp', title: 'Lycée Balzac ERP', text: 'A whole school in one system, from admissions to accounting.', image: thumb('lycee-balzak-erp') },
        { id: 'hr', title: 'HR System', text: 'Contracts, attendance, payroll, loans and evaluations.', image: thumb('hr') },
    ],
};

export const venuesCaseStudy: CaseStudy = {
    tagline: 'A booking website for football, padel and squash courts, by MeetnTrain.',
    role: 'Front End Developer',
    challenge: [
        'Booking a court usually means calling several places to ask about the price and the free hours. The answers change by day, by sport and by length of the game.',
        'Venues puts these answers on the page. Players choose a sport and a city, open a venue and book a time without a phone call.',
    ],
    stats: [
        { value: '3', label: 'sports on one venue page: football, padel and squash' },
        { value: '2', label: 'choices to start a search: sport and city' },
    ],
    features: [
        { title: 'Search', text: 'Start from a sport and a city, or from the featured venues.' },
        { title: 'Venue page', text: 'Photos, rating, courts, amenities and the place on a map.' },
        { title: 'Prices and hours', text: 'Each court shows its price and its opening hours for every day.' },
        { title: 'Booking', text: 'Choose the court, the date, the start time and the length, then pay.' },
    ],
    engineering: [
        { title: 'The price follows the length', text: 'Changing the length updates the end time and the amount on the button.' },
        { title: 'Booking without leaving the page', text: 'Prices, booking and sign in open over the venue page.' },
        { title: 'Maps', text: 'Each venue is placed on Google Maps, and cards show how far away it is.' },
        { title: 'Sign in with Google', text: 'Players can use their Google account or an email and password.' },
    ],
    stack: ['React', 'JavaScript', 'Google Maps', 'Google Sign-In'],
    screens: [
        { src: `${IMG}/venues/screens/home.webp`, title: 'Home', caption: 'Search by sport and city, then featured venues.' },
        { src: `${IMG}/venues/screens/venue-page.webp`, title: 'Venue page', caption: 'Courts, amenities and the map beside the booking button.' },
        { src: `${IMG}/venues/screens/booking.webp`, title: 'Booking', caption: 'The amount is clear before paying.' },
        { src: `${IMG}/venues/screens/prices.webp`, title: 'Prices', caption: 'The price and the hours for each day.' },
        { src: `${IMG}/venues/screens/sign-in.webp`, title: 'Sign in', caption: 'With Google or an email.' },
    ],
    screensNote: 'Screenshots show the real interface with sample data.',
    relatedHeading: 'Related projects',
    related: [
        { id: 'venues-dashboard', title: 'Venues Dashboard', text: 'Where courts, prices and bookings are managed.', image: thumb('venues-dashboard') },
        { id: 'meetntrain', title: 'MeetnTrain', text: 'The sports community platform from the same company.', image: thumb('meetntrain') },
    ],
};

export const venuesDashboardCaseStudy: CaseStudy = {
    tagline: 'The dashboard behind Venues, where courts, prices, hours and bookings are managed.',
    role: 'Front End Developer',
    challenge: [
        'A venue can have several courts, and each court has its own sport, days, hours and prices. If one of these is wrong, a player books a time that does not exist.',
        'The dashboard leads the owner through the setup in order, then shows the bookings of each court on a calendar.',
    ],
    stats: [
        { value: '4', label: 'steps to add a new venue' },
        { value: '1', label: 'calendar for the slots of each court' },
    ],
    features: [
        { title: 'Venues', text: 'Photos, address, city, map location and amenities in one form.' },
        { title: 'Courts', text: 'Add several courts to a venue, each with its own sport.' },
        { title: 'Schedules', text: 'Set the day, the hours, the length of a slot and its price.' },
        { title: 'Bookings', text: 'Open a slot to see who booked it, the payment status and the amount.' },
    ],
    engineering: [
        { title: 'Setup in steps', text: 'Venue, court and schedule are created one after the other, so nothing is missed.' },
        { title: 'Slots on a calendar', text: 'Colors separate the slots, and the calendar is filtered by venue, court and dates.' },
        { title: 'Location from the map', text: 'The owner picks the place on the map.' },
        { title: 'Photos by drag and drop', text: 'Photos are dropped on the form or chosen from the device.' },
    ],
    stack: ['React', 'JavaScript', 'Google Maps'],
    screens: [
        { src: `${IMG}/venues-dashboard/screens/venues.webp`, title: 'Venues', caption: 'Every venue with its address and currency.' },
        { src: `${IMG}/venues-dashboard/screens/edit-a-venue.webp`, title: 'Edit a venue', caption: 'Details at the top, courts below.' },
        { src: `${IMG}/venues-dashboard/screens/new-venue.webp`, title: 'New venue', caption: 'The first of four steps.' },
        { src: `${IMG}/venues-dashboard/screens/schedule.webp`, title: 'Schedule', caption: 'Days, hours, length and price.' },
        { src: `${IMG}/venues-dashboard/screens/schedule-step.webp`, title: 'Schedule step', caption: 'The same form inside the setup.' },
        { src: `${IMG}/venues-dashboard/screens/bookings.webp`, title: 'Bookings', caption: 'The slots of one court during the week.' },
        { src: `${IMG}/venues-dashboard/screens/booking-details.webp`, title: 'Booking details', caption: 'Status, payment and time of one booking.' },
    ],
    screensNote: 'Screenshots show the real interface with sample data.',
    relatedHeading: 'Related projects',
    related: [
        { id: 'venues', title: 'Venues', text: 'The website where players find and book a court.', image: thumb('venues') },
        { id: 'meetntrain-dashboard', title: 'MeetnTrain Dashboard', text: 'Events, memberships, products and payouts for organizers.', image: thumb('meetntrain-dashboard') },
    ],
};

export const pythonxCaseStudy: CaseStudy = {
    tagline: 'A bold one-page website for a software company in the UAE.',
    role: 'Front End Developer',
    challenge: [
        'Most software companies describe themselves in the same words. PythonX needed a website that people remember after a short visit.',
        'The answer is one page with large type, strong contrast and little text. It moves from a clear promise to the services, the partners and a contact form.',
    ],
    stats: [
        { value: '1', label: 'page for the whole company' },
        { value: '6', label: 'sections in the menu' },
        { value: '4', label: 'services, from websites to VR and AR' },
    ],
    features: [
        { title: 'Opening screen', text: 'A short promise, a button to talk and moving ribbons that name the services.' },
        { title: 'Services', text: 'Web, mobile, CRM and ERP, and VR and AR, each on its own card.' },
        { title: 'About the company', text: 'The team, the mission and the vision, with photos from the UAE.' },
        { title: 'Contact', text: 'A form with three fields, and links to the social pages.' },
    ],
    engineering: [
        { title: 'A menu that stays', text: 'The menu stays at the top and leads to each section of the page.' },
        { title: 'Language switch', text: 'The language button is always in reach, beside the menu.' },
        { title: 'Built from sections', text: 'Each part is a separate React component, so it can change on its own.' },
        { title: 'Few colors', text: 'Black, white and one light blue keep the attention on the words.' },
    ],
    stack: ['React', 'JavaScript'],
    screens: [
        { src: `${IMG}/pythonx/screens/home.webp`, title: 'Home', caption: 'The promise and the ribbons of services.' },
        { src: `${IMG}/pythonx/screens/services.webp`, title: 'Services', caption: 'Four cards beside a large statement.' },
        { src: `${IMG}/pythonx/screens/mission-and-vision.webp`, title: 'Mission and vision', caption: 'Between photos of the UAE.' },
        { src: `${IMG}/pythonx/screens/about-us.webp`, title: 'About us', caption: 'The company and its team.' },
        { src: `${IMG}/pythonx/screens/partners.webp`, title: 'Partners', caption: 'The companies they work with.' },
        { src: `${IMG}/pythonx/screens/contact.webp`, title: 'Contact', caption: 'A short form at the end of the page.' },
    ],
};

export const newsAppCaseStudy: CaseStudy = {
    tagline: 'Nabgha, a React Native app that brings education news to students, parents and teachers in Egypt.',
    role: 'Mobile Developer',
    challenge: [
        'News about exams, results and school decisions is spread over many pages and groups. Students and parents often hear it late, or hear a version that is not correct.',
        'Nabgha is the graduation project of a team of journalism students at Al Shorouk Academy. They write the news, and I built the app that carries it.',
    ],
    stats: [
        { value: '6', label: 'sections on the home screen' },
        { value: '3', label: 'audiences: students, parents and teachers' },
    ],
    features: [
        { title: 'Education news', text: 'Urgent news first, then articles by section, such as technical education.' },
        { title: 'Help for students', text: 'Exam models, exam schedules, result dates and training.' },
        { title: 'Video', text: 'Reports and advice from university students, played inside the app.' },
        { title: 'Stay in touch', text: 'A newsletter, and links to the team on five platforms.' },
    ],
    engineering: [
        { title: 'Arabic from the start', text: 'The layout, the menus and the arrows were made for reading right to left.' },
        { title: 'Share and save', text: 'Two buttons stay beside the article while it is read.' },
        { title: 'YouTube inside the list', text: 'A video plays in its own card, without leaving the page.' },
        { title: 'A color for each section', text: 'Large cards with their own color and icon make the menu easy to scan.' },
    ],
    stack: ['React Native', 'JavaScript', 'YouTube', 'Right-to-left layout'],
    screens: [
        { src: `${IMG}/news-app/screens/home.webp`, title: 'Home', caption: 'Urgent news, then the sections.' },
        { src: `${IMG}/news-app/screens/news-list.webp`, title: 'News list', caption: 'Articles with the section, the writer and the date.' },
        { src: `${IMG}/news-app/screens/article.webp`, title: 'Article', caption: 'With share and save buttons.' },
        { src: `${IMG}/news-app/screens/sections.webp`, title: 'Sections', caption: 'Six cards, each with its own color.' },
        { src: `${IMG}/news-app/screens/media.webp`, title: 'Media', caption: 'Videos from the Nabgha team.' },
        { src: `${IMG}/news-app/screens/video.webp`, title: 'Video', caption: 'Played inside the list.' },
        { src: `${IMG}/news-app/screens/about-the-sections.webp`, title: 'About the sections', caption: 'What each section offers.' },
        { src: `${IMG}/news-app/screens/newsletter.webp`, title: 'Newsletter', caption: 'Sign up, or follow the team.' },
        { src: `${IMG}/news-app/screens/about-nabgha.webp`, title: 'About Nabgha', caption: 'The idea behind the app.' },
        { src: `${IMG}/news-app/screens/activities.webp`, title: 'Activities', caption: 'What the team did outside the app.' },
        { src: `${IMG}/news-app/screens/credits.webp`, title: 'Credits', caption: 'The people who supervised the project.' },
    ],
};

export const alrehailiCaseStudy: CaseStudy = {
    tagline: 'An Arabic library of lessons, audio, video and books for Sheikh Ibrahim Alrehaili.',
    role: 'WordPress Developer',
    challenge: [
        'Years of lectures come in many forms: videos, long audio series, books and written answers. Without order, a visitor who wants one lesson has to look through all of them.',
        'The website gives each form its own place and keeps related lessons close to each other. The team adds new material from WordPress, without a developer.',
    ],
    stats: [
        { value: '4', label: 'kinds of content: video, audio, books and fatwas' },
        { value: '9', label: 'sections in the main menu' },
    ],
    features: [
        { title: 'Audio series', text: 'A whole book explained in one player, with the list of its lessons.' },
        { title: 'Video lessons', text: 'Lectures sorted by subject, with a featured video on every page.' },
        { title: 'Books', text: 'Book covers in a gallery that leads to each book.' },
        { title: 'Live broadcast', text: 'A place in the menu for live lessons, beside the monthly talks.' },
    ],
    engineering: [
        { title: 'Content the team controls', text: 'Every lesson is a WordPress post with its sections, date and views.' },
        { title: 'Related lessons', text: 'Each lesson suggests others from the same section.' },
        { title: 'Easy to find', text: 'Search, breadcrumbs and lists of featured and most viewed lessons.' },
        { title: 'Light and dark', text: 'Visitors can change to a dark page for reading at night.' },
    ],
    stack: ['WordPress', 'YouTube'],
    screens: [
        { src: `${IMG}/alrehaili/screens/home.webp`, title: 'Home', caption: 'The newest lessons, with a featured video at the side.' },
        { src: `${IMG}/alrehaili/screens/audio-series.webp`, title: 'Audio series', caption: 'One player for a series of lessons.' },
        { src: `${IMG}/alrehaili/screens/books.webp`, title: 'Books', caption: 'Covers that lead to each book.' },
        { src: `${IMG}/alrehaili/screens/lesson.webp`, title: 'Lesson', caption: 'With its sections and related lessons.' },
        { src: `${IMG}/alrehaili/screens/biography.webp`, title: 'Biography', caption: 'Studies and books of the sheikh.' },
    ],
};

export const veilyaCaseStudy: CaseStudy = {
    tagline: 'An Arabic online store for hijabs, with cash on delivery across Egypt.',
    role: 'WordPress Developer',
    challenge: [
        'Hijabs are chosen by fabric, color and pattern, so the photos do most of the selling. The store had to look like a fashion brand and still be simple to order from.',
        'Veilya puts large photos first and sorts the products by fabric. The order itself follows the steps that shoppers in Egypt already know, up to paying at the door.',
    ],
    stats: [
        { value: '3', label: 'steps to order: cart, shipping and checkout' },
        { value: '2', label: 'fabrics to browse: digital and plain chiffon' },
    ],
    features: [
        { title: 'Shop by fabric', text: 'Tabs for digital and plain chiffon, and a list of new arrivals.' },
        { title: 'Product cards', text: 'Sale and regular price, quick view, favourites and add to cart.' },
        { title: 'Cart and coupons', text: 'Change quantities, apply a coupon and see the total with shipping.' },
        { title: 'Cash on delivery', text: 'Shoppers can pay when the order arrives.' },
    ],
    engineering: [
        { title: 'WooCommerce inside', text: 'Products, orders, coupons and shipping are managed from WordPress.' },
        { title: 'Its own design', text: 'The cart and the checkout follow the colors of the brand, not the default pages.' },
        { title: 'Arabic store', text: 'The menu, the products and the forms read from right to left.' },
        { title: 'Shipping by address', text: 'The shipping cost appears with the total before the order is placed.' },
    ],
    stack: ['WordPress', 'WooCommerce'],
    screens: [
        { src: `${IMG}/veilya/screens/home.webp`, title: 'Home', caption: 'The brand first, with the cart always in reach.' },
        { src: `${IMG}/veilya/screens/digital-chiffon.webp`, title: 'Digital chiffon', caption: 'Products of one fabric, with sale prices.' },
        { src: `${IMG}/veilya/screens/new-arrivals.webp`, title: 'New arrivals', caption: 'The latest additions in a slider.' },
        { src: `${IMG}/veilya/screens/cart.webp`, title: 'Cart', caption: 'Change the quantity or empty the cart.' },
        { src: `${IMG}/veilya/screens/coupon-and-shipping.webp`, title: 'Coupon and shipping', caption: 'The total before checkout.' },
        { src: `${IMG}/veilya/screens/checkout.webp`, title: 'Checkout', caption: 'Address, order summary and cash on delivery.' },
    ],
    screensNote: 'Screenshots show the real interface with sample data.',
};
