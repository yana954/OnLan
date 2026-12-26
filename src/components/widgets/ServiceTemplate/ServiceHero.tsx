'use client';

import { useState, type FormEvent } from 'react';
import type { ServiceContent } from '@/types/Service.interface';
import type { BreadcrumbItem } from '@/lib/routes';
import { Breadcrumbs } from '@/components/elements/Breadcrumbs';
import { Elements } from '@/components/elements';
import { SERVICE_STEP_BACKGROUND_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepBackgrounds';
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
    const [formOpen, setFormOpen] = useState(false);
    const backgroundImageSrc = SERVICE_STEP_BACKGROUND_BY_SLUG[service.slug];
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
            className="relative w-full overflow-x-hidden border-t border-onlan-lime/25 lg:min-h-[calc(100dvh-5rem)]"
            style={{ backgroundColor: '#0b0b0b' }}
            aria-labelledby={`service-hero-${service.slug}`}
        >
            {backgroundImageSrc && (
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImageSrc})` }}
                    />
                    <div className="absolute inset-0 bg-black/65 md:bg-transparent md:bg-linear-to-r md:from-black/90 md:from-0% md:via-black/80 md:via-50% md:to-black/25" />
                </div>
            )}

            <div className="relative z-1 container mx-auto max-w-7xl py-8 md:py-16 lg:py-24">
                <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
                    <div className="flex w-full flex-col lg:max-w-[calc(100%-29rem)]">
                        {breadcrumbs && (
                            <Breadcrumbs items={breadcrumbs} className="text-onlan-lavender" />
                        )}

                        <h1
                            id={`service-hero-${service.slug}`}
                            className="mt-4 text-balance text-3xl font-bold leading-tight text-white md:mt-8 md:text-4xl lg:text-[52px] lg:leading-[1.05]"
                        >
                            {service.title}
                        </h1>

                        {service.heroTagline && (
                            <p className="mt-5 hidden max-w-[640px] text-balance text-xl font-semibold leading-snug text-white md:mt-6 md:block md:text-2xl">
                                {service.heroTagline}
                            </p>
                        )}

                        <p className="mt-4 line-clamp-3 max-w-[640px] whitespace-pre-line text-base font-normal leading-7 text-white/90 md:line-clamp-none md:mt-6 md:text-lg md:leading-8">
                            {service.lead}
                        </p>

                        {service.highlights.length > 0 && (
                            <ul className="mt-5 flex w-full max-w-[720px] flex-wrap gap-x-4 gap-y-2.5 md:mt-8 md:gap-y-3">
                                {service.highlights.slice(0, 3).map((item, i) => (
                                    <li
                                        key={item}
                                        className={`${i > 1 ? 'max-md:hidden ' : ''}inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-white md:text-sm`}
                                    >
                                        <span className="size-2 shrink-0 rounded-full bg-onlan-lime" aria-hidden />
                                        <span className="rounded-full border border-white/70 px-3 py-1.5">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="w-full md:hidden">
                        {!formOpen && (
                            <button
                                type="button"
                                onClick={() => setFormOpen(true)}
                                className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-onlan-lime px-6 text-base font-semibold text-onlan-blue"
                            >
                                {t('Замовити розрахунок', 'Request a quote')}
                                <span aria-hidden>→</span>
                            </button>
                        )}
                    </div>

                    <div className={`${formOpen ? '' : 'max-md:hidden '}w-full max-w-full shrink-0 lg:max-w-[464px]`}>
                        <form
                            className="w-full rounded-[20px] border border-[#D5E82D] bg-black/35 p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] backdrop-blur-[17px] md:p-6"
                            onSubmit={onSubmit}
                            onChange={reset}
                            noValidate
                        >
                            <p className="mb-4 text-lg font-bold uppercase leading-tight tracking-[0.02em] text-onlan-lime md:text-xl">{t('Замовити розрахунок', 'Request a quote')}</p>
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
