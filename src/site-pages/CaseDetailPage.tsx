import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import CaseCard from '@/components/elements/CaseCard';
import { sentences, type CaseEntry } from '@/lib/cases';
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

    const steps = sentences(item.solution);
    const situationLabel = item.situationLabel ?? t('Ситуація', 'Situation');
    const solutionLabel = item.solutionLabel ?? t('Що зробили', 'What we did');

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

                    {image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt="" className="mt-8 aspect-[16/7] w-full rounded-2xl object-cover" />
                    )}

                    <div className="mt-6 flex flex-wrap gap-2">
                        <span className="rounded-full bg-onlan-lavender/60 px-4 py-1.5 text-sm font-semibold text-onlan-blue">
                            {service.tagLabel}
                        </span>
                        {item.route && (
                            <span className="rounded-full bg-onlan-lavender/60 px-4 py-1.5 text-sm font-semibold text-onlan-blue">
                                {item.route}
                            </span>
                        )}
                    </div>

                    <div className="mt-10 space-y-12">
                        {situationLabel && (
                            <section>
                                <h2 className="text-2xl font-bold text-onlan-black md:text-3xl">{situationLabel}</h2>
                                <p className="mt-4 max-w-3xl text-lg leading-8 text-onlan-black/85">{item.situation}</p>
                            </section>
                        )}

                        <section>
                            <h2 className="text-2xl font-bold text-onlan-black md:text-3xl">{solutionLabel}</h2>
                            {steps.length > 1 ? (
                                <ol className="mt-5 grid list-none gap-4 p-0">
                                    {steps.map((step, index) => (
                                        <li key={step} className="flex gap-4">
                                            <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-onlan-lime text-sm font-bold text-onlan-black">
                                                {index + 1}
                                            </span>
                                            <span className="max-w-3xl text-lg leading-8 text-onlan-black/85">{step}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <p className="mt-4 max-w-3xl text-lg leading-8 text-onlan-black/85">{item.solution}</p>
                            )}
                        </section>

                        {item.result && (
                            <section className="rounded-2xl bg-onlan-blue p-6 text-onlan-white md:p-8">
                                <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-onlan-lime">{t('Результат', 'Result')}</h2>
                                <p className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{item.result}</p>
                            </section>
                        )}
                    </div>

                    <div className="mt-12 rounded-2xl bg-onlan-lavender/50 p-6 md:p-8">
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
