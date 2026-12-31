import React from 'react';
import { articlePath, articles } from '@/data/articles';
import Link from '@/i18n/LocaleLink';

/** Article text whose links to other articles are written as [words](slug). */
const ArticleText = ({ text }: { text: string }) =>
    text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const [, words, slug] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? [];
        if (!slug) return <React.Fragment key={i}>{part}</React.Fragment>;
        if (!articles.some((article) => article.slug === slug)) throw new Error(`No article to link to: ${slug}`);
        return <Link key={i} href={articlePath(slug)}>{words}</Link>;
    });

export default ArticleText;
