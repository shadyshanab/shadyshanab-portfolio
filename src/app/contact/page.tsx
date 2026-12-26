import type { Metadata } from 'next';
import Contact from '@/components/contact';
import JsonLd from '@/components/seo/JsonLd';
import Wrapper from '@/layouts/Wrapper';
import { breadcrumbSchema, pageMetadata, personSchema } from '@/lib/seo';
import React from 'react';

export const metadata: Metadata = pageMetadata({
    title: 'Contact: Hire a Web, Mobile or ERP Developer',
    description:
        'Tell me about your website, mobile app, ERP system or UX project. Email Shady Shanab, a developer and designer in Cairo, Egypt, or connect on LinkedIn.',
    path: '/contact',
});

const index = () => (
    <Wrapper>
        <Contact />
        <JsonLd graph={[personSchema, breadcrumbSchema([{ name: 'Contact', path: '/contact' }])]} />
    </Wrapper>
);

export default index;
