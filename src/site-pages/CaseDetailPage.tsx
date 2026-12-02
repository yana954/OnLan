import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import CaseCard from '@/components/elements/CaseCard';
import type { CaseEntry } from '@/lib/cases';
import { caseImage } from '@/lib/images';
import { pick, type Lang } from '@/lib/i18n';
import type { BreadcrumbItem } from '@/lib/routes';
import { servicePath } from '@/lib/routes';

type Props = {
    entry: CaseEntry;
    others: CaseEntry[];
    breadcrumbs: BreadcrumbItem[];
    lang: Lang;
};

/** `/cases/[slug]` — one case: situation, solution, result. Server-rendered. */
export default function CaseDetailPage({ entry, others, breadcrumbs, lang }: Props) {
    const t = <T,>(uk: T, en: T) => pick(lang, uk, en);
    const { id, service, item } = entry;
    const image = caseImage(service.slug, Number(id.split('-').pop()) - 1);

    const blocks = [
        { label: item.situationLabel ?? t('Ситуація', 'Situation'), text: item.situation, accent: false },
        { label: item.solutionLabel ?? t('Рішення', 'Solution'), text: item.solution, accent: false },
        ...(item.result ? [{ label: t('Результат', 'Result'), text: item.result, accent: true }] : []),
    ].filter((block) => block.label || block.text);

    return (
        <article className="w-full bg-onlan-white py-10 md:py-14 lg:py-20">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                    <Link
                        to={servicePath(service.slug)}
                        className="mt-8 inline-block text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80 no-underline hover:text-onlan-blue"
                    >
                        {service.tagLabel}
                    </Link>
                    <h1 className="mt-3 text-balance text-3xl font-bold leading-tight text-onlan-black md:text-4xl lg:text-[42px]">
                        {item.title}
                    </h1>
                    {item.route && <p className="mt-3 text-base font-medium text-onlan-black/55 md:text-lg">{item.route}</p>}

                    {image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt="" className="mt-8 aspect-[16/7] w-full rounded-2xl object-cover" />
                    )}

                    <div className="mt-8 divide-y divide-onlan-black/10">
                        {blocks.map((block) => (
                            <section
                                key={block.label + block.text.slice(0, 12)}
                                className="grid gap-2 py-6 md:grid-cols-[170px_1fr] md:gap-8"
                            >
                                <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-onlan-blue">{block.label}</h2>
                                <p
                                    className={
                                        block.accent
                                            ? 'text-xl font-semibold leading-snug text-onlan-black md:text-2xl'
                                            : 'text-base leading-relaxed text-onlan-black/85 md:text-lg'
                                    }
                                >
                                    {block.text}
                                </p>
                            </section>
                        ))}
                    </div>

                    <div className="mt-6 rounded-2xl bg-onlan-lavender/50 p-6 md:p-8">
                        <p className="text-xl font-semibold text-onlan-black">
                            {t('Схожа ситуація з вашим вантажем?', 'A similar situation with your cargo?')}
                        </p>
                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link to="/contacts#contact-form" className="btn btn-lime btn-lg no-underline max-sm:w-full">
                                {t('Обговорити вантаж', 'Discuss your cargo')}
                            </Link>
                            <Link to={servicePath(service.slug)} className="font-semibold text-onlan-blue underline-offset-4 hover:underline">
                                {service.title} →
                            </Link>
                        </div>
                    </div>
                </div>

                {others.length > 0 && (
                    <section className="mt-14" aria-label={t('Інші кейси', 'More case studies')}>
                        <h2 className="text-2xl font-bold text-onlan-black">{t('Інші кейси', 'More case studies')}</h2>
                        <ul className="mt-6 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                            {others.map((other) => (
                                <li key={other.id} className="h-full">
                                    <CaseCard entry={other} readLabel={t('Читати кейс', 'Read the case')} />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </article>
    );
}
