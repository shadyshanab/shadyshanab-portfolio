import type { Locale } from '@/i18n/config';
import {
    hrList, inventoryList, jewelryList, pythonXList, rehailiList, standardErpList, venuesDashboardList, venuesList,
} from '@/image-cloudinary-urls/projectsUrlsList';
import { featuredProjects } from './featured-projects';
import { getProjects } from './localized';

interface Cover {
    color: string;
    /** One wide screenshot for websites, three phone screens for apps. */
    screens: string[];
    /** Which part of the image to keep; the top left corner by default. */
    position?: string;
}

const IMG = '/assets/img/projects';

/** Projects with a full-screen scene keep the look they have there. */
const featured = (id: string): Cover => {
    const item = featuredProjects.find((project) => project.id === id);
    if (!item) throw new Error(`${id} is not a featured project`);
    return { color: item.color, screens: item.screens };
};

/**
 * Every project in the home page gallery, in the order shown.
 * Three to a row; the first and the last are the wide ones.
 */
const covers: Record<string, Cover> = {
    'meetntrain': featured('meetntrain'),
    'kemet': featured('kemet'),
    'alsaad-keys': featured('alsaad-keys'),
    'news-app': featured('news-app'),
    'clara': featured('clara'),
    'pythonx': { color: '#9a6a1f', screens: [pythonXList[0]], position: '50% 0' },
    'lycee-balzak-erp': { ...featured('lycee-balzak-erp'), position: '50% 0' },
    'city-stores': featured('city-stores'),
    'digital-sales': { color: '#7d5f5b', screens: [`${IMG}/digital-sales/home.webp`] },
    'veilya': { color: '#a5634a', screens: [`${IMG}/veilya/home.webp`], position: '50% 0' },
    'venues': { color: '#2c3f73', screens: [venuesList[1]], position: '50% 0' },
    'meetntrain-admin': { color: '#8a4a1c', screens: [`${IMG}/meetntrain/admin/home.webp`] },
    'hr': { color: '#2f5f9e', screens: [hrList[0]] },
    'jewelry': { color: '#8d7132', screens: [jewelryList[1]], position: '100% 0' },
    'inventory-management-system': { color: '#23324f', screens: [inventoryList[0]], position: '50% 0' },
    'alrehaili': { color: '#1f6b62', screens: [rehailiList[0]], position: '50% 0' },
    'venues-dashboard': { color: '#1c6b57', screens: [venuesDashboardList[4]], position: '100% 0' },
    'standard-erp': { color: '#17504f', screens: [standardErpList[0]], position: '50% 0' },
    'meetntrain-dashboard': featured('meetntrain-dashboard'),
};

export const getGallery = (locale: Locale) => {
    const projects = getProjects(locale);
    const missing = Object.keys(projects).filter((id) => !covers[id]);
    if (missing.length) throw new Error(`No gallery cover for: ${missing.join(', ')}`);
    return Object.entries(covers).map(([id, cover]) => {
        const { title, tag, technology, date } = projects[id];
        return { id, title, tag, technology, date, ...cover };
    });
};

export type GalleryProject = ReturnType<typeof getGallery>[number];
