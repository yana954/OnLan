'use client';

import { Elements } from '@/components/elements';
import { Link } from '@/lib/router';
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
            className="relative w-full bg-onlan-white pb-12 pt-6 md:pb-16 md:pt-8 lg:pb-20 lg:pt-10"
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
                    title={t('Приклади з практики', 'Examples from practice')}
                    type="h2"
                    className="mt-4 max-w-3xl text-balance text-onlan-black md:mt-6"
                />

                <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
                    {cases.map((item, index) => (
                        <article
                            key={item.title}
                            className="flex flex-col rounded-2xl border border-onlan-black/10 bg-onlan-white p-5 md:p-6"
                        >
                            <h3 className="text-balance text-lg font-semibold leading-snug text-onlan-black md:text-xl">
                                {item.title}
                            </h3>
                            {item.route && (
                                <p className="mt-2 text-sm font-medium leading-snug text-onlan-black/55">{item.route}</p>
                            )}
                            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-onlan-black/75 md:text-base">
                                {item.situation}
                            </p>
                            <Link
                                to={`/cases#${service.slug}-${index + 1}`}
                                className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-onlan-blue underline-offset-4 hover:underline md:text-base"
                            >
                                {t('Читати кейс', 'Read the case')}
                                <span aria-hidden>→</span>
                            </Link>
                        </article>
                    ))}
                </div>

                <Link
                    to="/cases"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-onlan-black underline-offset-4 hover:underline md:text-base"
                >
                    {t('Усі кейси', 'All case studies')}
                    <span aria-hidden>→</span>
                </Link>
            </div>
        </section>
    );
};
