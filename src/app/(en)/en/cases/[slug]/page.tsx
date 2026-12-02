import type { Metadata } from 'next';
import { CaseRoute, caseMetadata, caseSlugs } from '@/lib/pageBuilders';

type Props = { params: Promise<{ slug: string }> };

/** Only the known slugs are pre-rendered; anything else 404s. */
export function generateStaticParams() {
    return caseSlugs('en');
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return caseMetadata((await params).slug, 'en');
}

export default async function CasePageRoute({ params }: Props) {
    return <CaseRoute slug={(await params).slug} lang="en" />;
}
