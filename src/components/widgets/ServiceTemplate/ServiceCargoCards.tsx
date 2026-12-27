'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
    FaBox,
    FaBoxesStacked,
    FaBuilding,
    FaCartShopping,
    FaChair,
    FaClock,
    FaCubes,
    FaEarthAmericas,
    FaFlask,
    FaGears,
    FaIndustry,
    FaLayerGroup,
    FaMicrochip,
    FaMountain,
    FaShirt,
    FaSnowflake,
    FaTruckRampBox,
    FaWarehouse,
} from 'react-icons/fa6';
import type { ComponentType } from 'react';
import type { ServiceCargoCardIcon } from '@/content/serviceCargoCards';
import { HScroll } from '@/components/elements/HScroll';
import { useContent } from '@/hooks/useContent';
import { useT } from '@/components/app/LangProvider';
import {
    SERVICE_CARGO_IMAGE_FALLBACK,
    SERVICE_CARGO_IMAGES,
} from '@/content/serviceCargoImages';
import type { ServiceContent } from '@/types/Service.interface';

const CARGO_ICONS: Record<
    ServiceCargoCardIcon,
    ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
    furniture: FaChair,
    pallet: FaLayerGroup,
    construction: FaBuilding,
    equipment: FaGears,
    refrigerated: FaSnowflake,
    ltl: FaBoxesStacked,
    retail: FaCartShopping,
    industrial: FaIndustry,
    china: FaEarthAmericas,
    electronics: FaMicrochip,
    textile: FaShirt,
    marketplace: FaCartShopping,
    parts: FaGears,
    urgent: FaClock,
    samples: FaFlask,
    raw: FaMountain,
    container: FaBox,
    oversize: FaTruckRampBox,
    metal: FaIndustry,
    tank: FaWarehouse,
    machinery: FaGears,
    import: FaBox,
    ecommerce: FaCartShopping,
};

interface ServiceCargoCardsProps {
    service: ServiceContent;
}

type CargoCardProps = {
    title: string;
    route: string;
    icon: ServiceCargoCardIcon;
    imageSeed: string;
    index: number;
};

function CargoCard({ title, route, icon, imageSeed, index }: CargoCardProps) {
    const cardRef = useRef<HTMLLIElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const Icon = CARGO_ICONS[icon];

    useEffect(() => {
        const node = cardRef.current;
        if (!node) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <li
            ref={cardRef}
            className="w-[78%] shrink-0 snap-start overflow-hidden rounded-[14px] bg-onlan-white text-left sm:w-auto shadow-[0_8px_28px_rgba(25,30,70,0.1)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(25,30,70,0.16)]"
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                transitionDelay: `${index * 70}ms`,
            }}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={SERVICE_CARGO_IMAGES[imageSeed] ?? SERVICE_CARGO_IMAGE_FALLBACK}
                alt={title}
                width={480}
                height={200}
                className="block h-[155px] w-full object-cover md:h-[155px]"
                loading="lazy"
            />
            <div className="p-6 md:px-6 md:py-7">
                <Icon className="mb-5 size-7 text-onlan-lime" aria-hidden />
                <h3 className="text-lg font-extrabold leading-snug text-onlan-black md:text-[19px]">
                    {title}
                </h3>
                <div className="my-4 h-[3px] w-8 rounded-full bg-onlan-lime" />
                <p className="text-sm leading-relaxed text-onlan-black/85 md:text-[15px]">
                    {route}
                </p>
            </div>
        </li>
    );
}

function renderCargoHeading(heading: string, highlight: string) {
    const index = heading.indexOf(highlight);
    if (index === -1) {
        return heading;
    }

    return (
        <>
            {heading.slice(0, index)}
            <span className="underline decoration-onlan-lime-dark decoration-4 underline-offset-[0.2em]">{highlight}</span>
            {heading.slice(index + highlight.length)}
        </>
    );
}

export const ServiceCargoCards = ({ service }: ServiceCargoCardsProps) => {
    const t = useT();
    const { cargoSections } = useContent();
    const section = cargoSections[service.slug];
    const headingId = `service-cargo-cards-${service.slug}`;

    if (!section) {
        return null;
    }

    return (
        <section
            className="relative w-full bg-onlan-white pb-4 pt-12 md:pb-6 md:pt-16 lg:pb-8 lg:pt-20"
            aria-labelledby={headingId}
        >
            <div className="container mx-auto">
                <div className="mb-10 text-left md:mb-12">
                    <div className="flex items-center justify-start gap-2">
                        <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                        <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                            <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                                {section.eyebrow}
                            </p>
                        </div>
                    </div>

                    <h2
                        id={headingId}
                        className="mt-6 max-w-4xl text-balance text-2xl font-extrabold uppercase leading-tight tracking-wide text-onlan-black md:text-[34px]"
                    >
                        {renderCargoHeading(section.heading, section.headingHighlight)}
                    </h2>
                </div>

                <HScroll hideFrom="sm:hidden" className="-mx-4 flex scroll-px-4 snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-[26px]">
                    {section.cards.map((card, index) => (
                        <CargoCard key={card.title} {...card} index={index} />
                    ))}
                </HScroll>

                <Link
                    to="/contacts#contact-form"
                    className="mt-10 inline-flex w-full items-center justify-center rounded-[10px] bg-onlan-lime px-10 py-4 text-base font-extrabold text-onlan-black transition-all hover:-translate-y-0.5 hover:opacity-90 sm:w-auto md:mt-11"
                >
                    {t('Розрахувати вартість', 'Calculate the cost')}
                </Link>
            </div>
        </section>
    );
};
