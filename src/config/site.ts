/** Where this site is, in every language. The texts about it are in src/i18n. */
export const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://shadyshanab.tech').replace(/\/$/, ''),
    /** Sender name of the contact form. */
    name: 'Shady Shanab',
    /** The name on the Google Business Profile; the same in every language, so the two match. */
    businessName: 'Shady Shanab Tech',
    email: 'shadyshanab.apps@gmail.com',
    whatsapp: { number: '201011046941', label: '+20 10 11046941' },
    linkedin: 'https://www.linkedin.com/in/shadyshanab/',
    github: 'https://github.com/shadyshanab',
    /** Share link of the Google Business Profile. */
    googleBusiness: 'https://share.google/nKBG3Yih3DuTS8Zxk',
    /** Measurement ID; public, like in the page of every site that uses it. */
    googleAnalytics: 'G-MDRW97JVKQ',
    photo: '/assets/img/hero/profile-picture.png',
    cv: '/assets/img/cv/Shady_Elsayed_CV.pdf',
};

/** Opens a WhatsApp chat with the message already written. */
export const whatsappUrl = (message: string) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const absolute = (path: string) => new URL(path, site.url).href;
