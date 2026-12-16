'use client';

import { Elements } from '@/components/elements';
import CaseCard from '@/components/elements/CaseCard';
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

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-10 lg:gap-6">
                    {cases.map((item, index) => (
                        <div key={item.title} className={index >= 2 ? 'hidden md:block' : undefined}>
                            <CaseCard
                                as="h3"
                                entry={{ id: `${service.slug}-${index + 1}`, service, item }}
                                readLabel={t('Читати кейс', 'Read the case')}
                            />
                        </div>
                    ))}
                </div>

                <Link
                    to="/cases"
                    className="btn btn-outline mt-8 inline-flex no-underline"
                >
                    {t('Усі кейси', 'All case studies')}
                    <span aria-hidden>→</span>
                </Link>
            </div>
        </section>
    );
};
