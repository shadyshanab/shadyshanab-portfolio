import { homeContent } from '@/components/homes/home/content';
import TestIframe from "@/components/homes/home/TestIframe";
import { type LangProps, readParams } from '@/i18n/params';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import '@/assets/scss/main.scss';

// A copy of the home page for trying the embed: keep it out of search.
export const metadata = { robots: { index: false, follow: false } };

const MainHome = async ({ params }: LangProps) => {
    const { locale } = await readParams(params);
    return (
        <Wrapper>
           <TestIframe {...homeContent(locale)} />
        </Wrapper>
    );
};

export default MainHome;
