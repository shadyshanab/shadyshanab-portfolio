import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HeroImage from '@/assets/img/hero/profile-picture.png';
import ContentPage, { base, ProjectCards, s } from '@/components/seo/ContentPage';
import { site } from '@/config/site';
import { servicePath, services } from '@/data/services';
import { pageMetadata, personSchema, profilePageSchema } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'About: Web, Mobile & ERP Developer in Cairo',
    description:
        'Shady Shanab is a front end developer at MeetnTrain and a web, mobile and ERP developer and UX designer in Cairo, Egypt. Experience, education and LinkedIn.',
    path: '/about',
    type: 'profile',
});

const history = [
    { title: 'Front End Developer, MeetnTrain', time: '2024 to present', text: 'The public web app, the organizer dashboard and the admin dashboard of a UAE sports platform with 700+ communities.' },
    { title: 'Front End Developer, Egy Codes', time: '2022 to 2024', text: 'ERP products in React: accounting, sales, purchases, stock, HR and CRM.' },
    { title: 'WordPress Developer, freelance', time: '2020 to 2022', text: 'Custom themes and plugins, and online stores with WooCommerce.' },
    { title: 'Bachelor of Computer Science', time: '2019 to 2023', text: 'Arab Academy for Science, Technology and Maritime Transport. First of the batch, excellent with honor.' },
];

const AboutPage = () => (
    <ContentPage trail={[{ name: 'About', path: '/about' }]} schema={[profilePageSchema, personSchema]}>
        <div className={s.intro}>
            <div>
                <h1 className={s.heading}>About Shady Shanab</h1>
                <p className={base.tagline}>
                    I am a web, mobile and ERP developer and a UX designer in Cairo, Egypt. I build with Next.js, React and React Native, and I design what I build. Today I work on MeetnTrain, a sports-community platform in the UAE.
                </p>
                <div className={s.actions}>
                    <a href={site.linkedin} target="_blank" rel="me noopener">Connect on LinkedIn</a>
                    <a href={site.github} target="_blank" rel="me noopener">See my GitHub</a>
                    <Link href="/contact">Contact me</Link>
                    <a href={site.cv}>Download my CV</a>
                </div>
            </div>
            <div className={s.portrait}>
                <Image src={HeroImage} alt="Shady Shanab, web, mobile and ERP developer" sizes="(max-width: 767px) 90vw, 360px" preload />
            </div>
        </div>

        <section className={base.section}>
            <h2 className={base.heading}>What I do</h2>
            <div className={base.grid}>
                {services.map((service) => (
                    <div key={service.slug} className={base.item}>
                        <h3><Link href={servicePath(service.slug)}>{service.name}</Link></h3>
                        <p>{service.intro}</p>
                    </div>
                ))}
            </div>
        </section>

        <section className={base.section}>
            <h2 className={base.heading}>Experience and education</h2>
            <div className={base.grid}>
                {history.map((item) => (
                    <div key={item.title} className={base.item}>
                        <h3>{item.title}</h3>
                        <p>{item.time}</p>
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>

        <section className={base.section}>
            <h2 className={base.heading}>Selected work</h2>
            <ProjectCards ids={['meetntrain', 'alsaad-keys', 'lycee-balzak-erp', 'kemet']} />
        </section>
    </ContentPage>
);

export default AboutPage;
