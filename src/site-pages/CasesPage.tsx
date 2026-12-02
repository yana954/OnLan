import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import CaseCard from '@/components/elements/CaseCard';
import { getContent } from '@/content';
import { collectCases } from '@/lib/cases';
import { pick, type Lang } from '@/lib/i18n';
import type { BreadcrumbItem } from '@/lib/routes';

type Props = {
    breadcrumbs: BreadcrumbItem[];
    lang: Lang;
};

/** `/cases` — grid of short case teasers; each opens its own page. Server-rendered. */
export default function CasesPage({ breadcrumbs, lang }: Props) {
    const { services } = getContent(lang);
    const cases = collectCases(services);
    const t = <T,>(uk: T, en: T) => pick(lang, uk, en);

    return (
        <section className="w-full bg-onlan-white py-10 md:py-14 lg:py-20">
            <div className="container mx-auto px-4">
                <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                <h1 className="mt-6 max-w-4xl text-balance text-3xl font-bold leading-tight text-onlan-black md:text-4xl lg:text-5xl">
                    {t('Кейси', 'Case studies')}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-onlan-black/70 md:text-lg">
                    {t(
                        'Коли щось іде не за планом, ми шукаємо рішення. Ось кілька прикладів.',
                        'When something does not go to plan, we find a solution. Here are a few examples.',
                    )}
                </p>

                <ul className="mt-10 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
                    {cases.map((entry) => (
                        <li key={entry.id} className="h-full">
                            <CaseCard entry={entry} readLabel={t('Читати кейс', 'Read the case')} />
                        </li>
                    ))}
                </ul>

                <p className="mt-10 text-base text-onlan-black/85 md:mt-12 md:text-lg">
                    {t('Схожа ситуація з вашим вантажем?', 'A similar situation with your cargo?')}{' '}
                    <Link to="/contacts#contact-form" className="font-semibold text-onlan-blue underline underline-offset-4">
                        {t('Напишіть нам', 'Write to us')}
                    </Link>
                </p>
            </div>
        </section>
    );
}
