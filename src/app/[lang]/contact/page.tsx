import type { Metadata } from 'next';
import Contact from '@/components/contact';
import JsonLd from '@/components/seo/JsonLd';
import { getDictionary } from '@/i18n/dictionaries';
import { type LangProps, readParams } from '@/i18n/params';
import Wrapper from '@/layouts/Wrapper';
import { breadcrumbSchema, pageMetadata, personSchema } from '@/lib/seo';
import React from 'react';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).contact;
    return pageMetadata({ locale, title, description, path: '/contact' });
}

const index = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    return (
        <Wrapper>
            <Contact />
            <JsonLd graph={[personSchema(locale), breadcrumbSchema(locale, [{ name: getDictionary(locale).common.contact, path: '/contact' }])]} />
        </Wrapper>
    );
};

export default index;
