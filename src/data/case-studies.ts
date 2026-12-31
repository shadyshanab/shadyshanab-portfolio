import type { CaseStudy, ProjectScreen } from '@/types/project';
import { hrList, jewelryList } from '@/image-cloudinary-urls/projectsUrlsList';

const IMG = '/assets/img/projects';

const lyceeCard = { id: 'lycee-balzak-erp', title: 'Lycée Balzac ERP', text: 'A whole school in one system, from admissions to accounting.', image: `${IMG}/lyceebalzak/home.webp` };
const hrCard = { id: 'hr', title: 'HR System', text: 'Contracts, attendance, payroll, loans and evaluations.', image: hrList[0] };
const jewelryCard = { id: 'jewelry', title: 'Jewelry System', text: 'Every piece followed by its own barcode.', image: jewelryList[1] };

const lyceeScreens: ProjectScreen[] = [
    { src: `${IMG}/lyceebalzak/home.webp`, title: 'Home', caption: 'Ten areas of the school, each one click away.' },
    { src: `${IMG}/lyceebalzak/dashboard.webp`, title: 'Dashboard', caption: 'Students, classes and bus trips, with the capacity of every education level.' },
    { src: `${IMG}/lyceebalzak/student.webp`, title: 'Student registration', caption: 'Four steps: student, parents, registration and history.' },
    { src: `${IMG}/lyceebalzak/classes.webp`, title: 'Classes', caption: 'Capacity and reserved places for each class and year.' },
    { src: `${IMG}/lyceebalzak/receivable.webp`, title: 'Receivables', caption: 'Payments linked to an account, a cost center and a currency.' },
    { src: `${IMG}/lyceebalzak/purchase-invoice.webp`, title: 'Purchase invoice', caption: 'Items, discounts and tax calculated line by line.' },
    { src: `${IMG}/lyceebalzak/refund-invoice.webp`, title: 'Refund invoice', caption: 'A clear summary that is ready to print.' },
    { src: `${IMG}/lyceebalzak/permissions.webp`, title: 'Roles and permissions', caption: 'Read, add, edit and remove rights, set for each role.' },
    { src: `${IMG}/lyceebalzak/student-reports.webp`, title: 'Student affairs reports', caption: 'Eleven reports, from nationalities and siblings to school certificates.' },
    { src: `${IMG}/lyceebalzak/purchase-report.webp`, title: 'Purchase report', caption: 'Opens as a document, ready to print or download.' },
    { src: `${IMG}/lyceebalzak/student-affairs.webp`, title: 'Student affairs menu', caption: 'Each area opens its own list of pages.' },
    { src: `${IMG}/lyceebalzak/chart-of-accounts.webp`, title: 'Chart of accounts', caption: 'Accounts in levels, with Arabic, English and French names.' },
    { src: `${IMG}/lyceebalzak/purchases.webp`, title: 'Purchases', caption: 'Every invoice with its tax, currency and payment type.' },
    { src: `${IMG}/lyceebalzak/invoice-totals.webp`, title: 'Invoice totals', caption: 'Discounts, tax and the final amount, also written in words.' },
    { src: `${IMG}/lyceebalzak/settings.webp`, title: 'Program settings', caption: 'Choose the account behind each stock movement.' },
];

export const lyceeCaseStudy: CaseStudy = {
    tagline: 'A large school ERP that covers admissions, students, transportation, stock, purchases, sales and accounting in one system.',
    role: 'Front End Developer',
    challenge: [
        'A school is several organizations at once. It admits students, runs buses, buys and sells supplies, and keeps full accounts. When each of these lives in its own program or spreadsheet, the same family or invoice is typed more than once and the copies stop matching.',
        'The goal was one system for all of it, where every department sees only its own part and the accounts stay connected to what happens in the school. I built its front end in React at Egy Codes.',
    ],
    stats: [
        { value: '10', label: 'areas of the school in one system' },
        { value: '11', label: 'student affairs reports' },
        { value: '3', label: 'languages for names: Arabic, English and French' },
        { value: '4', label: 'steps to register a student' },
    ],
    features: [
        { title: 'Admissions and student affairs', text: 'Student, parent and registration details, class places, transfers, withdrawals and school certificates.' },
        { title: 'Accounting', text: 'A chart of accounts in levels, receivables, cost centers, account analysis and exchange rates.' },
        { title: 'Purchases, sales and stock', text: 'Invoices and refunds with discounts and tax, for supplies such as school uniforms.' },
        { title: 'Transportation', text: 'Bus trips managed by their own team, beside the student records they depend on.' },
    ],
    engineering: [
        { title: 'Permissions for each role', text: 'Admissions, transportation, sales and accounting each get their own read, add, edit and remove rights.' },
        { title: 'Settings that drive the accounts', text: 'The school chooses which accounts stock, purchases and sales post to, without a code change.' },
        { title: 'One pattern for large tables', text: 'Search, column choice, filters, density and export work the same way across the system.' },
        { title: 'Arabic and English', text: 'The interface switches language and direction, and reports open as documents ready to print.' },
    ],
    stack: ['React', 'JavaScript', 'Redux', 'Material UI', 'Ant Design', 'Axios'],
    screens: lyceeScreens,
    relatedHeading: 'More business systems',
    related: [hrCard, jewelryCard],
};

const kemetScreens: ProjectScreen[] = [
    { src: `${IMG}/kemet/home.webp`, title: 'Home', caption: 'Start from a type of tourism or a city.' },
    { src: `${IMG}/kemet/place.webp`, title: 'Place', caption: 'Qaitbay Citadel, with its 360 and VR views at the top.' },
    { src: `${IMG}/kemet/tour.webp`, title: 'Virtual tour', caption: 'Look around the citadel, move between scenes or enable VR.' },
    { src: `${IMG}/kemet/destinations.webp`, title: 'Destinations', caption: 'Each card shows its city, its themes and the views it offers.' },
    { src: `${IMG}/kemet/folklore.webp`, title: 'Folklore', caption: 'Cultural tales with sorting and filters.' },
    { src: `${IMG}/kemet/home-arabic.webp`, title: 'Arabic', caption: 'The whole layout turns right to left.' },
    { src: `${IMG}/kemet/related.webp`, title: 'Opening hours', caption: 'Visiting times, then related places to explore next.' },
    { src: `${IMG}/kemet/recommended.webp`, title: 'Recommended', caption: 'Suggested destinations and top tales on the home screen.' },
];

export const kemetCaseStudy: CaseStudy = {
    tagline: 'A React Native app that lets people visit Egypt\'s landmarks in 360 and VR, in Arabic and English.',
    role: 'Mobile Developer',
    challenge: [
        'Photos do not show what it feels like to stand inside an Egyptian temple or in front of a citadel by the sea. Kemet set out to give travelers that feeling before they book a trip, using only a phone and a simple headset like Google Cardboard.',
        'Building VR into a mobile app was the hard part. The tour had to work for everyone, so each place can be explored by hand in a 360 view, or in VR with a headset.',
    ],
    stats: [
        { value: '36', label: 'travel experiences' },
        { value: '14', label: 'folklore tales' },
        { value: '2', label: 'ways to explore, 360 and VR' },
        { value: '2', label: 'languages, Arabic and English' },
    ],
    features: [
        { title: 'Virtual tours', text: 'Look around a landmark in 360, move between its scenes, and switch to VR with one tap.' },
        { title: 'Find a place', text: 'Search, or browse by city and by type of tourism: cultural, nature, medical and ecological.' },
        { title: 'Folklore', text: 'Tales and traditions from different regions and eras, beside the places they belong to.' },
        { title: 'Plan a visit', text: 'An overview, opening hours, related destinations and a list of favourites.' },
    ],
    engineering: [
        { title: 'VR is optional', text: 'The tour opens in 360 first, and VR is a button inside it. Nobody needs a headset to use the app.' },
        { title: 'Two reading directions', text: 'Arabic changes the whole layout: the menu, the cards and the order of the tabs.' },
        { title: 'The same card everywhere', text: 'Home, destinations and related places share one card, with its city, themes and 360 and VR icons.' },
        { title: 'One codebase', text: 'React Native keeps the screens, the content and both languages in one project.' },
    ],
    stack: ['React Native', 'JavaScript', '360 panoramas', 'VR', 'Right-to-left layout'],
    screens: kemetScreens,
};

const hrScreens: ProjectScreen[] = [
    { src: hrList[0], title: 'Overview', caption: 'Employees by status and by department.' },
    { src: hrList[1], title: 'Salary details', caption: 'Basic salary in two currencies, with allowances, bonuses and exchange rates.' },
    { src: hrList[2], title: 'Payroll by department', caption: 'Generate a new payroll or open an old one.' },
    { src: hrList[3], title: 'Payroll reports', caption: 'Choose the report, the language and the month, then print.' },
    { src: hrList[4], title: 'Evaluation', caption: 'Rate an employee on principles the company defines.' },
];

export const hrCaseStudy: CaseStudy = {
    tagline: 'An HR system that follows an employee from the job offer to the contract, attendance, payroll and evaluation.',
    role: 'Front End Developer',
    challenge: [
        'Payroll becomes difficult when people are paid in different ways. Some salaries here are split between Egyptian pounds and euros, with an exchange rate, allowances, bonuses, loans and deductions on top.',
        'The system brings all of these into one place, so a monthly payroll is generated from data that is already there and nobody rebuilds it by hand. I built its front end at Egy Codes.',
    ],
    stats: [
        { value: '2', label: 'salary currencies, EGP and EUR' },
        { value: '3', label: 'languages for names: Arabic, English and French' },
        { value: '2', label: 'payroll views, by department and by company' },
        { value: '2', label: 'steps to a contract: person, then salary' },
    ],
    features: [
        { title: 'Recruitment', text: 'Offers for new candidates become contracts, with salary and allowances carried along.' },
        { title: 'Attendance', text: 'Daily and monthly attendance, exceptions and long-term vacations.' },
        { title: 'Payroll', text: 'Salaries, rewards, deductions and allowances, with printed receipts and reports.' },
        { title: 'Loans', text: 'Requests, approval and an installment plan that can be delayed when needed.' },
    ],
    engineering: [
        { title: 'Long forms in steps', text: 'Personal details and salary are separate steps, and each field is checked as it is filled in.' },
        { title: 'Totals that explain themselves', text: 'Converted amounts and totals update from the rate and the percentage, and stay read-only.' },
        { title: 'Work in bulk', text: 'Employees and attendance can be added many at a time.' },
        { title: 'Reports in the reader\'s language', text: 'The language of a report is chosen on its own, separate from the interface.' },
    ],
    stack: ['React', 'JavaScript', 'Redux', 'Ant Design', 'Styled Components', 'Axios'],
    screens: hrScreens,
    relatedHeading: 'More business systems',
    related: [lyceeCard, jewelryCard],
};

const jewelryScreens: ProjectScreen[] = [
    { src: jewelryList[1], title: 'Serial numbers', caption: 'Five rings become five items, each with a barcode, a weight and a price.' },
    { src: jewelryList[0], title: 'Purchase invoice', caption: 'Condition, karat, total weight, quantity, prices and photos.' },
    { src: jewelryList[2], title: 'Several items', caption: 'Finished items wait at the side while the next one is added.' },
    { src: jewelryList[3], title: 'Item details', caption: 'Check every serial number before saving the invoice.' },
    { src: jewelryList[4], title: 'All purchases', caption: 'Edit, refund, print the invoice or print its barcodes.' },
];

export const jewelryCaseStudy: CaseStudy = {
    tagline: 'A jewelry store system where every ring, chain and bracelet has its own barcode.',
    role: 'Front End Developer',
    challenge: [
        'Two rings of the same model are not the same item. They can differ in weight, karat and price, so a normal stock system that only counts pieces does not work for a jewelry store.',
        'This system gives every piece its own serial number when it is bought. The store can then follow that exact piece until it is sold. I built its front end in Arabic at Egy Codes.',
    ],
    stats: [
        { value: '1', label: 'barcode for every single piece' },
        { value: '4', label: 'details on each piece: karat, weight, price and photo' },
    ],
    features: [
        { title: 'Purchases', text: 'One invoice holds many items, with the supplier, the showroom and the payment type.' },
        { title: 'Serial numbers', text: 'Enter a quantity and the system creates that many pieces, each with its own barcode.' },
        { title: 'Prices for each piece', text: 'Weight, purchase price and sale price can differ between pieces of the same model.' },
        { title: 'Printing', text: 'Print the invoice for the file and the barcodes for the pieces.' },
    ],
    engineering: [
        { title: 'Generate, then adjust', text: 'Pieces are created together to save time, then photos and details are set one by one.' },
        { title: 'Review before saving', text: 'A summary of each item stays beside the form and can be opened, edited or removed.' },
        { title: 'Arabic first', text: 'The interface was designed right to left for the people who work in the store.' },
        { title: 'Refunds from the invoice', text: 'A return starts from the original purchase, so the pieces do not have to be typed again.' },
    ],
    stack: ['React', 'JavaScript', 'Redux', 'Ant Design', 'Styled Components', 'Axios'],
    screens: jewelryScreens,
    relatedHeading: 'More business systems',
    related: [lyceeCard, hrCard],
};

const cityStoresScreens: ProjectScreen[] = [
    { src: `${IMG}/city-stores/outlet.webp`, title: 'Shops', caption: 'Offers first, then shops by category.' },
    { src: `${IMG}/city-stores/products.webp`, title: 'Products', caption: 'Browse all shops together, by department and type.' },
    { src: `${IMG}/city-stores/store.webp`, title: 'Shop page', caption: 'Categories, rating, reviews and products of one shop.' },
    { src: `${IMG}/city-stores/shirt.webp`, title: 'Product page', caption: 'Color, size and variations.' },
    { src: `${IMG}/city-stores/basket.webp`, title: 'Basket', caption: 'Items from two shops in one order.' },
    { src: `${IMG}/city-stores/shop-list.webp`, title: 'Shop list', caption: 'Every shop with its rating.' },
    { src: `${IMG}/city-stores/shorts.webp`, title: 'Product details', caption: 'Regular and sale price side by side.' },
    { src: `${IMG}/city-stores/welcome.webp`, title: 'Welcome', caption: 'The first screen before signing in.' },
];

export const cityStoresCaseStudy: CaseStudy = {
    tagline: 'Uber Eats for clothes: a React Native app that brings nearby boutiques into one basket.',
    role: 'Mobile Developer',
    challenge: [
        'Small clothing shops have good products and no easy way to show them online. Shoppers have to visit one shop after another to find out what is in stock.',
        'City Stores, my graduation project, puts those shops in one app. Shoppers browse and order from several of them together, and each shop manages its own products from a dashboard.',
    ],
    stats: [
        { value: '1', label: 'basket for items from different shops' },
        { value: '2', label: 'sides: an app for shoppers and a dashboard for shops' },
    ],
    features: [
        { title: 'Browse by shop', text: 'Find shops by category and open one to see its products, rating and reviews.' },
        { title: 'Browse by product', text: 'Browse every shop together for shirts, pants, T-shirts or kids\' clothes.' },
        { title: 'Shared basket', text: 'Add items from several shops, then edit or remove them before placing one order.' },
        { title: 'Shop dashboard', text: 'Shops upload and update what they have in stock.' },
    ],
    engineering: [
        { title: 'Products with variations', text: 'One product holds several versions, each with its own color, size and price.' },
        { title: 'Every item knows its shop', text: 'The basket shows which shop each item comes from, so one order can cover several.' },
        { title: 'Four clear tabs', text: 'Shops, products, orders and profile stay in reach on every screen.' },
        { title: 'Ratings that help', text: 'Shops show their rating in the list, before you open them.' },
    ],
    stack: ['React Native', 'JavaScript', 'React'],
    screens: cityStoresScreens,
};
