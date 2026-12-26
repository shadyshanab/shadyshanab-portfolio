/** Where this site is, in every language. The texts about it are in src/i18n. */
export const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://shadyshanab.tech').replace(/\/$/, ''),
    /** Sender name of the contact form. */
    name: 'Shady Shanab',
    email: 'shadyshanab.apps@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shadyshanab/',
    github: 'https://github.com/shadyshanab',
    photo: '/assets/img/hero/profile-picture.png',
    cv: '/assets/img/cv/Shady_Elsayed_CV.pdf',
};

export const absolute = (path: string) => new URL(path, site.url).href;
