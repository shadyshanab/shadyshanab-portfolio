/** Who and where this site is. Metadata, structured data, header and footer all read from here. */
export const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://shadyshanab.tech').replace(/\/$/, ''),
    name: 'Shady Shanab',
    alternateName: 'Shady Elsayed',
    jobTitle: 'Web, Mobile & ERP Developer and UX Designer',
    description:
        'Shady Shanab is a web, mobile and ERP developer and UX designer in Cairo, Egypt. He builds with Next.js, React and React Native.',
    email: 'shadyshanab.apps@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shadyshanab/',
    github: 'https://github.com/shadyshanab',
    photo: '/assets/img/hero/profile-picture.png',
    cv: '/assets/img/cv/Shady_Elsayed_CV.pdf',
};

export const absolute = (path: string) => new URL(path, site.url).href;
