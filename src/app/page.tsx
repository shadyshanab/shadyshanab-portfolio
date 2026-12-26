import HomeOne from '@/components/homes/home';
import JsonLd from '@/components/seo/JsonLd';
import { site } from '@/config/site';
import Wrapper from '@/layouts/Wrapper';
import { pageMetadata, personSchema, websiteSchema } from '@/lib/seo';
import type { Metadata } from 'next';
import React from 'react';
import '@/assets/scss/main.scss';

const title = `${site.name} | Web, Mobile & ERP Developer, UX Designer`;

export const metadata: Metadata = {
    ...pageMetadata({
        title,
        description:
            'Web, mobile app and ERP developer and UX designer in Cairo, Egypt. I build with Next.js, React and React Native. See 18 projects and get in touch.',
        path: '/',
    }),
    title: { absolute: title },
};

const MainHome = () => (
    <Wrapper>
        <HomeOne />
        <JsonLd graph={[websiteSchema, personSchema]} />
    </Wrapper>
);

export default MainHome;
