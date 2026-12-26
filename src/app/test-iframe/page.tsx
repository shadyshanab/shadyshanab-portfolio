// src/app/page.tsx
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import '@/assets/scss/main.scss';
import TestIframe from "@/components/homes/home/TestIframe";


// A copy of the home page for trying the embed: keep it out of search.
export const metadata = { robots: { index: false, follow: false } };

const MainHome = () => {
    return (
        <Wrapper>
           <TestIframe/>
        </Wrapper>
    );
};

export default MainHome;
