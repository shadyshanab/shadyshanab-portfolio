import {
    digitalSalesCaseStudy, inventoryCaseStudy, standardErpCaseStudy, venuesCaseStudy, venuesDashboardCaseStudy, pythonxCaseStudy, newsAppCaseStudy, alrehailiCaseStudy, veilyaCaseStudy
} from "@/data/case-studies-more";
import { meetntrain, meetntrainDashboard } from "@/data/meetntrain-data";
import { alsaadKeys } from "@/data/alsaad-keys-data";
import { clara } from "@/data/clara-data";
import { cityStoresCaseStudy, hrCaseStudy, jewelryCaseStudy, kemetCaseStudy, lyceeCaseStudy } from "@/data/case-studies";
import type { ProjectData } from "@/types/project";

export const allProjects: Record<string, ProjectData> = {
    "meetntrain": meetntrain,
    "meetntrain-dashboard": meetntrainDashboard,
    "alsaad-keys": alsaadKeys,
    "clara": clara,
    "digital-sales": {
        id: "digital-sales",
        title: "Digital Sales",
        technology: "Next.js",
        tag: "website",
        date: "2023",
        client: "Digital Sales",
        services: ["Company Website", "Landing Page", "Industry Showcase", "Quote Form"],
        description: "Digital Sales is the website of a digital transformation and e-commerce company. It presents the company's services, the industries and brands it works with and the steps of its work, and lets visitors ask for a quote.",
        images: digitalSalesCaseStudy.screens.map((screen) => screen.src),
        caseStudy: digitalSalesCaseStudy,
        liveLink: "http://digital-sales.vercel.app/"
    },
    "inventory-management-system": {
        id: "inventory-management-system",
        title: "Inventory Management System",
        technology: "Next.js",
        tag: "website",
        date: "2023",
        client: "Saad Group",
        services: ["Product Management", "Purchase Management", "Sales Management", "Inventory Management", "Reports", "Dashboard"],
        description: "Developed an Inventory Management System for NextERP. Implemented modules covering various aspects: Product Management, Purchase Management, Sales Management, Inventory Management, Reports, and Dashboard. Perfect solution for small enterprises to manage their inventory.",
        images: inventoryCaseStudy.screens.map((screen) => screen.src),
        caseStudy: inventoryCaseStudy,
        liveLink: "#" // repository is not public: https://github.com/shadyshanabApps/Stock-Management
    },
    "lycee-balzak-erp": {
        id: "lycee-balzak-erp",
        title: "Lycée Balzac School ERP",
        technology: "React",
        tag: "website",
        date: "2022",
        client: "Lycée Balzac",
        services: ["Accounting", "Student Management", "Transportation", "Admissions", "Reports"],
        description: "A school ERP for Lycée Balzac that runs the whole school in one system: admissions, student records, classes, transportation, stock, purchases, sales and accounting. Each department works in its own area with its own permissions, and a dashboard brings the numbers together for the people who manage the school.",
        images: lyceeCaseStudy.screens.map((screen) => screen.src),
        caseStudy: lyceeCaseStudy,
        liveLink: "#" // site is down, restore when back: http://www.school.erp.egycodes.com/
    },
    "standard-erp": {
        id: "standard-erp",
        title: "Standard ERP",
        technology: "React",
        tag: "website",
        date: "2023",
        client: "Standard",
        services: ["Accounting", "Sales", "Purchases", "Stocks", "Reports", "Permissions"],
        description: "Developed a comprehensive ERP system customized for enterprise management. Implemented modules covering Accounting, Journals, Sales, Purchases, Stocks, Reports, and Permissions. Full Solution for Enterprise Management.",
        images: standardErpCaseStudy.screens.map((screen) => screen.src),
        caseStudy: standardErpCaseStudy,
        liveLink: "#" // site is down, restore when back: http://www.erp.egycodes.com/
    },
    "hr": {
        id: "hr",
        title: "HR System",
        technology: "React",
        tag: "website",
        date: "2022",
        client: "Standard",
        services: ["Attendance", "Payroll", "Recruitment", "Performance Management", "Leave Management", "Expense Management"],
        description: "An HR and payroll system that covers recruitment, contracts, employees, attendance, vacations, loans, rewards, deductions, payroll and evaluations. It handles salaries in Egyptian pounds and euros, and prints salary receipts and payroll reports.",
        images: hrCaseStudy.screens.map((screen) => screen.src),
        caseStudy: hrCaseStudy,
        liveLink: "#" // site is down: http://www.hr.egycodes.com/
    },
    "jewelry": {
        id: "jewelry",
        title: "Jewelry Store System",
        technology: "React",
        tag: "website",
        date: "2022",
        client: "Jewelry Store",
        services: ["Purchase Management", "Serial Tracking", "Sales Management", "Inventory Management"],
        description: "A management system for jewelry stores that gives every piece its own serial number and barcode. It covers purchases, refunds, sales, stock and reports, and records the karat, weight, price and photo of each piece.",
        images: jewelryCaseStudy.screens.map((screen) => screen.src),
        caseStudy: jewelryCaseStudy,
        liveLink: "#" // site is down: http://jewelry.egycodes.com/
    },
    "venues": {
        id: "venues",
        title: "Venues",
        technology: "React",
        tag: "website",
        date: "2023",
        client: "MeetnTrain",
        services: ["Venue Discovery", "Booking System", "Event Management"],
        description: "Venues is a website for finding and booking sports venues, built for MeetnTrain. Players search by sport and city, compare courts, prices and opening hours, and book and pay for a time online.",
        images: venuesCaseStudy.screens.map((screen) => screen.src),
        caseStudy: venuesCaseStudy,
        liveLink: "#" // site is down: https://venues.com/
    },
    "venues-dashboard": {
        id: "venues-dashboard",
        title: "Venues Dashboard",
        technology: "React",
        tag: "website",
        date: "2023",
        client: "MeetnTrain",
        services: ["Venue Management", "Booking Management", "Event Management"],
        description: "Venues Dashboard is where the sports venues on Venues are managed. Owners add their venues and courts, set the hours and prices for each day, and follow bookings and payments on a calendar.",
        images: venuesDashboardCaseStudy.screens.map((screen) => screen.src),
        caseStudy: venuesDashboardCaseStudy,
        liveLink: "#"
    },
    "pythonx": {
        id: "pythonx",
        title: "PythonX",
        technology: "React",
        tag: "website",
        date: "2023",
        client: "Pythonx",
        services: ["Web Development", "Mobile App Development", "Tech Solutions"],
        description: "Pythonx Tech Solutions is a sleek one-page website for Pythonx, a software company specializing in web and mobile app development. The site features sections including a captivating landing page, about us, mission, vision, and a contact form, showcasing Pythonx's expertise and commitment to cutting-edge technology.",
        images: pythonxCaseStudy.screens.map((screen) => screen.src),
        caseStudy: pythonxCaseStudy,
        liveLink: "https://pythonx.ae/"
    },
    "kemet": {
        id: "kemet",
        title: "Kemet VR",
        technology: "React Native",
        tag: "mobile app",
        date: "2023",
        client: "Kemet",
        services: ["Mobile Development", "VR Technology", "Tourism Platform"],
        description: "Kemet is a React Native mobile app for exploring Egypt's most famous landmarks in 360 and VR, with a headset like Google Cardboard or with only a phone. People browse destinations by city and type of tourism, read local folklore and plan a visit, in Arabic or English.",
        images: kemetCaseStudy.screens.map((screen) => screen.src),
        caseStudy: kemetCaseStudy,
        liveLink: "#"
    },
    "news-app": {
        id: "news-app",
        title: "News App",
        technology: "React Native",
        tag: "mobile app",
        date: "2023",
        client: "Nabgha Team",
        services: ["Educational Content", "News Updates", "Student Resources"],
        description: "Nabgha is a modern educational app designed for students to stay updated with the latest news in education, including exam templates, study resources, and important academic announcements. The app offers a user-friendly interface and timely updates to help students stay informed and prepared.",
        images: newsAppCaseStudy.screens.map((screen) => screen.src),
        caseStudy: newsAppCaseStudy,
        liveLink: "#"
    },
    "city-stores": {
        id: "city-stores",
        title: "City Stores",
        technology: "React Native",
        tag: "mobile app",
        date: "2023",
        client: "Graduation Project",
        services: ["E-commerce", "Local Shopping", "Inventory Management"],
        description: "City Stores is a React Native shopping app that connects people with nearby clothing boutiques. Shoppers browse by shop or by product, read ratings and order from several shops in one basket, while each shop manages its products from its own dashboard.",
        images: cityStoresCaseStudy.screens.map((screen) => screen.src),
        caseStudy: cityStoresCaseStudy,
        liveLink: "#"
    },
    "alrehaili": {
        id: "alrehaili",
        title: "Alrehaili",
        technology: "WordPress",
        tag: "website",
        date: "2021",
        client: "Sheikh Ibrahim Alrehaili",
        services: ["Content Management", "WordPress Development", "Islamic Content"],
        description: "Alrehaili is an Islamic website that provides blogs, articles, audios and videos about Islam for sheikh Ibrahim Alrehaili. Full Solution for Islamic Content.",
        images: alrehailiCaseStudy.screens.map((screen) => screen.src),
        caseStudy: alrehailiCaseStudy,
        liveLink: "#" // site is down, restore when back: https://al-rehaili.net/
    },
    "veilya": {
        id: "veilya",
        title: "Veilya",
        technology: "WordPress",
        tag: "website",
        date: "2021",
        client: "Veilya",
        services: ["E-commerce", "WooCommerce", "Online Store"],
        description: "Veilya is an online store for hijabs and accessories. Full Solution for Online Store.",
        images: veilyaCaseStudy.screens.map((screen) => screen.src),
        caseStudy: veilyaCaseStudy,
        liveLink: "#" // site is down, restore when back: https://veilya.com/
    }
};
