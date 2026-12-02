import { CasesRoute, staticPageMetadata } from '@/lib/pageBuilders';

export const metadata = staticPageMetadata('/cases', 'en');

export default function Cases() {
    return <CasesRoute lang="en" />;
}
