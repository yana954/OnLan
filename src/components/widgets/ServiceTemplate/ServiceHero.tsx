'use client';

import type { FormEvent } from 'react';
import type { ServiceContent } from '@/types/Service.interface';
import type { BreadcrumbItem } from '@/lib/routes';
import { Breadcrumbs } from '@/components/elements/Breadcrumbs';
import { Elements } from '@/components/elements';
import { useLang, useT } from '@/components/app/LangProvider';
import { FormNotice } from '@/components/elements/FormNotice';
import { useLeadSubmit } from '@/lib/leadForm';

interface ServiceHeroProps {
    service: ServiceContent;
    breadcrumbs?: BreadcrumbItem[];
}

export const ServiceHero = ({ service, breadcrumbs }: ServiceHeroProps) => {
    const t = useT();
    const lang = useLang();
    const { status, submit, reset } = useLeadSubmit();
    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const get = (k: string) => String(fd.get(k) ?? '');
        const ok = await submit({
            source: `service-${service.slug}`,
            lang,
            name: get('name'),
            phone: get('phone'),
            route: get('route'),
            weight: get('weight'),
            website: get('website'),
        });
        if (ok) form.reset();
    };

    return (
        <section
            className="relative w-full min-h-[calc(100dvh-5rem)] overflow-x-hidden border-t border-onlan-blue/10 bg-gradient-to-br from-white via-white to-onlan-lavender/40 lg:min-h-[calc(100dvh-5rem)]"
            aria-labelledby={`service-hero-${service.slug}`}
        >
            <div className="relative z-1 container mx-auto max-w-7xl py-12 md:py-16 lg:py-24">
                <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
                    <div className="flex w-full flex-col lg:max-w-[calc(100%-29rem)]">
                        {breadcrumbs && (
                            <Breadcrumbs items={breadcrumbs} className="text-onlan-blue" />
                        )}

                        <h1
                            id={`service-hero-${service.slug}`}
                            className="mt-6 text-balance text-3xl font-bold leading-tight text-onlan-blue md:mt-8 md:text-4xl lg:text-[52px] lg:leading-[1.05]"
                        >
                            {service.title}
                        </h1>

                        {service.heroTagline && (
                            <p className="mt-5 max-w-[640px] text-balance text-xl font-semibold leading-snug text-onlan-black md:mt-6 md:text-2xl">
                                {service.heroTagline}
                            </p>
                        )}

                        <p className="mt-5 max-w-[640px] whitespace-pre-line text-base font-normal leading-7 text-onlan-black/70 md:mt-6 md:text-lg md:leading-8">
                            {service.lead}
                        </p>

                        {service.highlights.length > 0 && (
                            <ul className="mt-7 flex w-full max-w-[720px] flex-wrap gap-3 md:mt-8">
                                {service.highlights.slice(0, 3).map((item) => (
                                    <li
                                        key={item}
                                        className="inline-flex rounded-full border border-onlan-blue/20 bg-onlan-blue/5 px-4 py-2 text-sm font-medium leading-snug text-onlan-blue md:text-base"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="w-full max-w-full shrink-0 lg:max-w-[464px]">
                        <form
                            className="w-full rounded-[20px] border border-[#D5E82D] bg-onlan-blue p-5 shadow-[0_24px_48px_-16px_rgba(44,53,140,0.45)] md:p-6"
                            onSubmit={onSubmit}
                            onChange={reset}
                            noValidate
                        >
                            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                            {service.heroForm?.title && (
                                <div className="mb-5">
                                    <p className="text-xl font-semibold leading-snug text-white md:text-2xl">
                                        {service.heroForm.title}
                                    </p>
                                    {service.heroForm.text && (
                                        <p className="mt-2 text-sm font-light leading-relaxed text-onlan-lavender md:text-base">
                                            {service.heroForm.text}
                                        </p>
                                    )}
                                </div>
                            )}
                            <div className="flex flex-col gap-4">
                                <Elements.Input
                                    id={`service-hero-name-${service.slug}`}
                                    name="name"
                                    type="text"
                                    label={t('Ваше ім’я', 'Your name')}
                                    labelClassName="!text-onlan-white"
                                    placeholder={t('Наприклад, Олена', 'e.g. Olena')}
                                    className="w-full"
                                    inputWrapClassName="flex !h-[61px] min-h-[61px] items-center border-onlan-white bg-onlan-white"
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                />

                                <Elements.Input
                                    id={`service-hero-phone-${service.slug}`}
                                    name="phone"
                                    type="tel"
                                    label={t('Номер телефону', 'Phone number')}
                                    labelClassName="!text-onlan-white"
                                    placeholder={t('+380 __ ___ __ __', '+380 __ ___ __ __')}
                                    className="w-full"
                                    inputWrapClassName="flex !h-[61px] min-h-[61px] items-center border-onlan-white bg-onlan-white"
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                />

                                <Elements.Input
                                    id={`service-hero-route-${service.slug}`}
                                    name="route"
                                    type="text"
                                    label={service.heroForm?.routeLabel ?? t('Маршрут', 'Route')}
                                    labelClassName="!text-onlan-white"
                                    placeholder={service.heroForm?.routePlaceholder ?? t('Наприклад, Шанхай → Київ', 'e.g. Shanghai → Kyiv')}
                                    className="w-full"
                                    inputWrapClassName="flex !h-[61px] min-h-[61px] items-center border-onlan-white bg-onlan-white"
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                />

                                <Elements.Input
                                    id={`service-hero-weight-${service.slug}`}
                                    name="weight"
                                    type="text"
                                    label={service.heroForm?.cargoLabel ?? t('Вага / м³', 'Weight / m³')}
                                    labelClassName="!text-onlan-white"
                                    placeholder={service.heroForm?.cargoPlaceholder ?? t('Наприклад, 1 200 кг / 8 м³', 'e.g. 1,200 kg / 8 m³')}
                                    className="w-full"
                                    inputWrapClassName="flex !h-[61px] min-h-[61px] items-center border-onlan-white bg-onlan-white"
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                />
                            </div>

                            <Elements.Button
                                type="submit"
                                variant="accent"
                                size="md"
                                disabled={status === 'sending'}
                                className="mt-6 h-12 w-full justify-center font-semibold disabled:opacity-50 lg:h-14"
                            >
                                {t('Замовити прорахунок', 'Request a quote')}
                            </Elements.Button>
                            <div className="mt-3">
                                <FormNotice status={status} />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
