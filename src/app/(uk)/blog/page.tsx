import { BlogRoute, staticPageMetadata } from '@/lib/pageBuilders';

export const metadata = staticPageMetadata('/blog', 'uk');

export default function Blog() {
    return <BlogRoute lang="uk" />;
}
