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
            <div className="container mx-auto max-w-6xl px-4">
                <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                <Link
                    to={servicePath(service.slug)}
                    className="mt-8 inline-block text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80 no-underline hover:text-onlan-blue"
                >
                    {service.tagLabel}
                </Link>
                <h1 className="mt-3 max-w-4xl text-balance text-3xl font-bold leading-tight text-onlan-black md:text-4xl lg:text-[44px]">
                    {item.title}
                </h1>

                {image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt="" className="mt-8 aspect-[16/7] w-full rounded-2xl object-cover" />
                )}

                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
                    <div className="space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold text-onlan-black md:text-3xl">{situationLabel}</h2>
                            <p className="mt-4 max-w-3xl text-lg leading-8 text-onlan-black/85">{item.situation}</p>
                        </section>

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

                        <section className="rounded-2xl bg-onlan-lavender/50 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-onlan-blue md:text-2xl">
                                {t('Про послугу: ', 'About the service: ')}
                                {service.title}
                            </h2>
                            <p className="mt-3 max-w-3xl text-base leading-relaxed text-onlan-black/80 md:text-lg">{service.lead}</p>
                            <ul className="mt-5 grid list-none gap-3 p-0 sm:grid-cols-2">
                                {service.benefits.slice(0, 4).map((benefit) => (
                                    <li key={benefit.title} className="rounded-xl bg-onlan-white p-4">
                                        <p className="font-semibold text-onlan-black">{benefit.title}</p>
                                        <p className="mt-1 text-sm leading-snug text-onlan-black/70">{benefit.description}</p>
                                    </li>
                                ))}
                            </ul>
                            <Link to={servicePath(service.slug)} className="btn btn-outline mt-6 inline-flex no-underline">
                                {t('Детальніше про послугу', 'More about the service')}
                                <span aria-hidden>→</span>
                            </Link>
                        </section>

                        {service.faq.length > 0 && (
                            <section aria-labelledby="case-faq">
                                <h2 id="case-faq" className="text-2xl font-bold text-onlan-black md:text-3xl">
                                    {t('Часті запитання', 'Frequently asked questions')}
                                </h2>
                                <div className="mt-5 divide-y divide-onlan-black/10 border-y border-onlan-black/10">
                                    {service.faq.slice(0, 3).map((faq) => (
                                        <details key={faq.question} className="group py-4">
                                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-onlan-black md:text-lg [&::-webkit-details-marker]:hidden">
                                                {faq.question}
                                                <span aria-hidden className="shrink-0 text-2xl font-light leading-none text-onlan-blue transition-transform group-open:rotate-45">+</span>
                                            </summary>
                                            <p className="mt-3 text-base leading-relaxed text-onlan-black/80">{faq.answer}</p>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <aside className="lg:sticky lg:top-28 lg:self-start">
                        <div className="rounded-2xl border border-onlan-black/10 bg-onlan-white p-6 shadow-[0_12px_36px_rgba(25,30,70,0.08)]">
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-onlan-blue/80">{t('Про кейс', 'Case facts')}</p>
                            <dl className="mt-4 divide-y divide-onlan-black/10">
                                <div className="py-3">
                                    <dt className="text-sm text-onlan-black/55">{t('Послуга', 'Service')}</dt>
                                    <dd className="mt-1 font-semibold text-onlan-black">
                                        <Link to={servicePath(service.slug)} className="text-onlan-blue no-underline hover:underline">
                                            {service.title}
                                        </Link>
                                    </dd>
                                </div>
                                {item.route && (
                                    <div className="py-3">
                                        <dt className="text-sm text-onlan-black/55">{t('Маршрут / вантаж', 'Route / cargo')}</dt>
                                        <dd className="mt-1 font-semibold text-onlan-black">{item.route}</dd>
                                    </div>
                                )}
                            </dl>
                            <p className="mt-2 text-lg font-semibold leading-snug text-onlan-black">
                                {t('Схожа ситуація з вашим вантажем?', 'A similar situation with your cargo?')}
                            </p>
                            <Link to="/contacts#contact-form" className="btn btn-lime btn-lg mt-4 w-full justify-center no-underline">
                                {t('Обговорити вантаж', 'Discuss your cargo')}
                            </Link>
                            <Link to="/cases" className="btn btn-outline mt-3 w-full justify-center no-underline">
                                {t('Усі кейси', 'All case studies')}
                            </Link>
                        </div>
                    </aside>
                </div>

                {others.length > 0 && (
                    <section className="mt-16" aria-label={t('Інші кейси', 'More case studies')}>
                        <h2 className="text-2xl font-bold text-onlan-black md:text-3xl">{t('Інші кейси', 'More case studies')}</h2>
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
