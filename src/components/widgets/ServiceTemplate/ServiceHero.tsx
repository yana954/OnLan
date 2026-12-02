'use client';

import type { FormEvent } from 'react';
import type { ServiceContent } from '@/types/Service.interface';
import type { BreadcrumbItem } from '@/lib/routes';
import { Breadcrumbs } from '@/components/elements/Breadcrumbs';
import { Elements } from '@/components/elements';
import { SERVICE_STEP_BACKGROUND_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepBackgrounds';
import { useT } from '@/components/app/LangProvider';

interface ServiceHeroProps {
    service: ServiceContent;
    breadcrumbs?: BreadcrumbItem[];
}

export const ServiceHero = ({ service, breadcrumbs }: ServiceHeroProps) => {
    const t = useT();
    const backgroundImageSrc = SERVICE_STEP_BACKGROUND_BY_SLUG[service.slug];
    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Hook up quote request handling when API is ready.
    };

    return (
        <section
            className="relative w-full min-h-[calc(100dvh-5rem)] overflow-x-hidden border-t border-onlan-lime/25 lg:min-h-[calc(100dvh-5rem)]"
            style={{ backgroundColor: '#2D368B' }}
            aria-labelledby={`service-hero-${service.slug}`}
        >
            {backgroundImageSrc && (
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImageSrc})` }}
                    />
                    <div className="absolute inset-0 bg-linear-to-br from-[#2D368B]/93 from-8% via-[#2D368B]/72 via-42% to-[#1a2058]/82" />
                </div>
            )}

            <div className="relative z-1 container mx-auto max-w-7xl px-4 py-12 md:py-16 lg:py-24">
                <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
                    <div className="flex w-full flex-col lg:max-w-[calc(100%-29rem)]">
                        {breadcrumbs && (
                            <Breadcrumbs items={breadcrumbs} className="text-onlan-lavender" />
                        )}

                        <h1
                            id={`service-hero-${service.slug}`}
                            className="mt-6 text-balance text-3xl font-bold leading-tight text-white md:mt-8 md:text-4xl lg:text-[52px] lg:leading-[1.05]"
                        >
                            {service.title}
                        </h1>

                        {service.heroTagline && (
                            <p className="mt-5 max-w-[640px] text-balance text-xl font-semibold leading-snug text-white md:mt-6 md:text-2xl">
                                {service.heroTagline}
                            </p>
                        )}

                        <p className="mt-5 max-w-[640px] whitespace-pre-line text-base font-light leading-7 text-onlan-lavender md:mt-6 md:text-lg md:leading-8">
                            {service.lead}
                        </p>

                        {service.highlights.length > 0 && (
                            <ul className="mt-7 flex w-full max-w-[720px] flex-wrap gap-3 md:mt-8">
                                {service.highlights.map((item, index) => {
                                    const note = service.highlightNotes?.[index];
                                    return (
                                        <li
                                            key={item}
                                            className={`border border-white/20 bg-white/10 text-white backdrop-blur-sm ${
                                                note
                                                    ? 'flex w-full flex-col gap-0.5 rounded-2xl px-4 py-3 sm:w-[calc(50%-0.375rem)]'
                                                    : 'inline-flex rounded-full px-4 py-2 text-sm font-medium leading-snug md:text-base'
                                            }`}
                                        >
                                            {note ? (
                                                <>
                                                    <span className="text-sm font-semibold leading-snug md:text-base">{item}</span>
                                                    <span className="text-sm font-light leading-snug text-onlan-lavender">{note}</span>
                                                </>
                                            ) : (
                                                item
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>

                    <div className="w-full max-w-full shrink-0 lg:max-w-[464px]">
                        <form
                            className="w-full rounded-[20px] border border-[#D5E82D] bg-white/10 p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] backdrop-blur-[17px] md:p-6"
                            onSubmit={onSubmit}
                            noValidate
                        >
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
                                className="mt-6 h-12 w-full justify-center font-semibold lg:h-14"
                            >
                                {t('Замовити прорахунок', 'Request a quote')}
                            </Elements.Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
