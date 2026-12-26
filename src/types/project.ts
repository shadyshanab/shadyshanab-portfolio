export interface ProjectScreen {
    src: string;
    title: string;
    caption: string;
}

export interface CaseStudy {
    tagline: string;
    role: string;
    /** Paragraphs: the problem, and what the project set out to do. */
    challenge?: string[];
    stats: { value: string; label: string }[];
    features: { title: string; text: string }[];
    engineering: { title: string; text: string }[];
    stack: string[];
    screens: ProjectScreen[];
    /** Shown under the screens heading, e.g. when the screenshots use sample data. */
    screensNote?: string;
    /** Default: "More of the platform". */
    relatedHeading?: string;
    related?: { id: string; title: string; text: string; image: string }[];
}

export interface ProjectData {
    id: string;
    title: string;
    technology: string;
    tag: string;
    date: string;
    client: string;
    services: string[];
    description: string;
    images: string[];
    liveLink: string;
    /** Projects with a case study get the full layout; the others keep the simple one. */
    caseStudy?: CaseStudy;
}
