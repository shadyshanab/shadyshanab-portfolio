'use client';
import React from 'react';
import Link from 'next/link';
import { localePath } from './config';
import { useI18n } from './I18nProvider';

/** next/link that stays in the visitor's language. Give it the plain path: /about. */
const LocaleLink = ({ href, ...props }: Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string }) => (
    <Link href={localePath(useI18n().locale, href)} {...props} />
);

export default LocaleLink;
