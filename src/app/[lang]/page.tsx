import HomeOne from '@/components/homes/home';
import { homeContent } from '@/components/homes/home/content';
import JsonLd from '@/components/seo/JsonLd';
import { getDictionary } from '@/i18n/dictionaries';
import { type LangProps, readParams } from '@/i18n/params';
import Wrapper from '@/layouts/Wrapper';
import { pageMetadata, personSchema, websiteSchema } from '@/lib/seo';
import type { Metadata } from 'next';
import React from 'react';
import '@/assets/scss/main.scss';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale } = await readParams(params);
    const { metaTitle: title, metaDescription: description } = getDictionary(locale).home;
    return { ...pageMetadata({ locale, title, description, path: '/' }), title: { absolute: title } };
}

const MainHome = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    return (
        <Wrapper>
            <HomeOne {...homeContent(locale)} />
            <JsonLd graph={[websiteSchema(locale), personSchema(locale)]} />
        </Wrapper>
    );
};

export default MainHome;
