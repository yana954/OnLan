import { CasesRoute, staticPageMetadata } from '@/lib/pageBuilders';

export const metadata = staticPageMetadata('/cases', 'uk');

export default function Cases() {
    return <CasesRoute lang="uk" />;
}
