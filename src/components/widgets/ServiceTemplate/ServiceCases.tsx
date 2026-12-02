'use client';

import { Elements } from '@/components/elements';
import type { ServiceContent } from '@/types/Service.interface';
import { useT } from '@/components/app/LangProvider';

interface ServiceCasesProps {
    service: ServiceContent;
}

export const ServiceCases = ({ service }: ServiceCasesProps) => {
    const t = useT();
    const headingId = `service-cases-${service.slug}`;
    const cases = service.cases ?? [];

    // No real cases yet: hide the section instead of showing a placeholder.
    if (cases.length === 0) return null;

    return (
        <section
            className="relative w-full bg-onlan-white py-12 md:py-16 lg:py-20"
            aria-labelledby={headingId}
        >
            <div className="container mx-auto px-4">
                <div className="flex w-full items-center justify-start gap-2">
                    <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                        <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                            {t('Кейси', 'Case studies')}
                        </p>
                    </div>
                </div>

                <Elements.Title
                    id={headingId}
                    title={t('Реальні приклади доставок', 'Real delivery examples')}
                    type="h2"
                    className="mt-4 max-w-3xl text-balance text-onlan-black md:mt-6"
                />

                {(
                    <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
                        {cases.map((item, index) => (
                            <article
                                key={item.title}
                                className="flex flex-col rounded-2xl border border-onlan-black/10 bg-onlan-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] md:p-8"
                            >
                                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-onlan-blue">
                                    {t('Кейс', 'Case')} {index + 1}
                                </p>
                                <h3 className="mt-3 text-balance text-xl font-semibold leading-snug text-onlan-black md:text-2xl">
                                    {item.title}
                                </h3>
                                {item.route && (
                                    <p className="mt-2 text-sm font-medium leading-snug text-onlan-black/60 md:text-base">
                                        {item.route}
                                    </p>
                                )}
                                <dl className="mt-5 space-y-4 text-sm leading-relaxed text-onlan-black/85 md:text-base">
                                    <div>
                                        {(item.situationLabel ?? t('Ситуація', 'Situation')) && (
                                            <dt className="font-semibold text-onlan-blue">
                                                {item.situationLabel ?? t('Ситуація', 'Situation')}
                                            </dt>
                                        )}
                                        <dd className="mt-1">{item.situation}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-onlan-blue">
                                            {item.solutionLabel ?? t('Рішення', 'Solution')}
                                        </dt>
                                        <dd className="mt-1">{item.solution}</dd>
                                    </div>
                                    {item.result && (
                                        <div>
                                            <dt className="font-semibold text-onlan-blue">{t('Результат', 'Result')}</dt>
                                            <dd className="mt-1">{item.result}</dd>
                                        </div>
                                    )}
                                </dl>
                                {item.takeaway && (
                                    <p className="mt-6 rounded-xl bg-onlan-lime px-4 py-3 text-base font-semibold leading-snug text-onlan-black">
                                        {item.takeaway}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
