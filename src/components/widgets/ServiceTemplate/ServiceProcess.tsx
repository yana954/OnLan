'use client';

import { useEffect, useRef, useState } from 'react';
import { Elements } from '@/components/elements';
import { HScroll } from '@/components/elements/HScroll';
import type { ServiceContent } from '@/types/Service.interface';
import { useT } from '@/components/app/LangProvider';

interface ServiceProcessProps {
    service: ServiceContent;
}

type ProcessStepItemProps = {
    number: string;
    title: string;
    description: string;
    index: number;
};

function ProcessStepItem({ number, title, description, index }: ProcessStepItemProps) {
    const itemRef = useRef<HTMLLIElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = itemRef.current;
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
            { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <li
            ref={itemRef}
            className="relative flex h-auto w-[78%] shrink-0 snap-start flex-col rounded-2xl md:h-full md:w-auto border border-onlan-black/10 bg-onlan-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-700 md:p-7"
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
                transitionDelay: `${index * 90}ms`,
            }}
        >
            <span
                className="select-none font-bold tabular-nums leading-none text-onlan-blue [font-size:clamp(2rem,8vw,5rem)]"
                aria-hidden
            >
                {number}
            </span>
            <h3 className="mt-3 text-lg font-semibold leading-snug text-onlan-black md:text-xl">
                {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-onlan-black/80 md:text-base">
                {description}
            </p>
        </li>
    );
}

export const ServiceProcess = ({ service }: ServiceProcessProps) => {
    const t = useT();
    const headingId = `service-process-${service.slug}`;

    if (!service.process.length) {
        return null;
    }

    return (
        <section
            className="relative w-full bg-onlan-white py-12 md:py-16 lg:py-20"
            aria-labelledby={headingId}
        >
            <div className="container mx-auto">
                <div className="flex w-full items-center justify-start gap-2">
                    <div className="size-2 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-4 py-2">
                        <p className="text-left text-sm font-semibold uppercase tracking-[0.14em] text-onlan-black">
                            {t('Як ми працюємо', 'How we work')}
                        </p>
                    </div>
                </div>

                <Elements.Title
                    id={headingId}
                    title={service.processHeading ?? t('Етапи роботи з вашим вантажем', 'Stages of working on your cargo')}
                    type="h2"
                    className="mt-6 max-w-4xl text-balance text-onlan-black"
                />

                <HScroll as="ol" hideFrom="md:hidden" className="-mx-4 mt-8 flex scroll-px-4 snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-4 [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-6">
                    {service.process.map((step, index) => (
                        <ProcessStepItem
                            key={step.number}
                            number={step.number}
                            title={step.title}
                            description={step.description}
                            index={index}
                        />
                    ))}
                </HScroll>
            </div>
        </section>
    );
};
