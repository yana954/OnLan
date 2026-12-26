import type { ServiceIconId } from '@/types/HowItWorks.interface';

export type ServiceBenefit = {
    title: string;
    description: string;
};

export type ServiceProcessStep = {
    number: string;
    title: string;
    description: string;
};

export type ServiceFaqItem = {
    question: string;
    answer: string;
};

export type ServiceCase = {
    title: string;
    situation: string;
    solution: string;
    result?: string;
    /** Optional one-line card teaser on /cases; falls back to result, then solution */
    teaser?: string;
    /** Optional short <title> part for /cases/[slug] (≤ ~48 chars) */
    seoTitle?: string;
    /** One-line takeaway shown under the story */
    takeaway?: string;
    /** Optional route / specs line under the case title */
    route?: string;
    /** Label overrides; an empty string hides the label */
    situationLabel?: string;
    solutionLabel?: string;
};

export type ServiceHeroForm = {
    title?: string;
    text?: string;
    routeLabel?: string;
    routePlaceholder?: string;
    cargoLabel?: string;
    cargoPlaceholder?: string;
};

export type ServiceContent = {
    /** URL segment for `/services/[slug]` */
    slug: string;
    /** Two-digit ordering number, used on cards in the home stack */
    number: string;
    /** Tag label used in chips (sticky stack and service hero eyebrow) */
    tagLabel: string;
    /** Main heading on cards and h1 on service page */
    title: string;
    /** Short summary used on the home stack */
    description: string;
    /** Hero lead paragraph on service page (1–2 sentences) */
    lead: string;
    iconId: ServiceIconId;
    /** Hero highlights (check-mark list under the lead) */
    highlights: string[];
    /** Optional second line for each highlight (same order as `highlights`) */
    highlightNotes?: string[];
    /** Optional bold line between the h1 and the lead */
    heroTagline?: string;
    /** Optional override for the benefits section heading */
    benefitsHeading?: string;
    /** Optional override for the process section heading */
    processHeading?: string;
    /** Optional copy/label overrides for the hero request form */
    heroForm?: ServiceHeroForm;
    /** Real customer cases; the section shows a placeholder while empty */
    cases?: ServiceCase[];
    benefits: ServiceBenefit[];
    process: ServiceProcessStep[];
    /** Cargo types / directions chips */
    cargoTypes: string[];
    faq: ServiceFaqItem[];
    /** Optional SEO overrides; otherwise derived from title/lead */
    seo?: {
        title?: string;
        description?: string;
    };
};
