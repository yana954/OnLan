import { BlogRoute, staticPageMetadata } from '@/lib/pageBuilders';

export const metadata = staticPageMetadata('/blog', 'en');

export default function Blog() {
    return <BlogRoute lang="en" />;
}
