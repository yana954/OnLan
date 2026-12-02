import type { Metadata } from 'next';
import { BlogPostRoute, blogMetadata, blogSlugs } from '@/lib/pageBuilders';

type Props = { params: Promise<{ slug: string }> };

/** Only the known slugs are pre-rendered; anything else 404s. */
export function generateStaticParams() {
    return blogSlugs('uk');
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return blogMetadata((await params).slug, 'uk');
}

export default async function BlogPostPageRoute({ params }: Props) {
    return <BlogPostRoute slug={(await params).slug} lang="uk" />;
}
