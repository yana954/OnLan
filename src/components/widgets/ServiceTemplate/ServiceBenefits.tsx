'use client';

import type { ComponentType } from 'react';
import { FaBox, FaFileSignature, FaPlane, FaShip, FaShuffle, FaTrain, FaTruck } from 'react-icons/fa6';
import {
    TbAlertTriangle,
    TbBox,
    TbCalendar,
    TbCircleCheck,
    TbClockBolt,
    TbCoin,
    TbEye,
    TbFileCheck,
    TbLock,
    TbMapPin,
    TbRoute,
    TbStack2,
    TbTruck,
    TbUsers,
} from 'react-icons/tb';
import type { ServiceContent } from '@/types/Service.interface';
import { useT } from '@/components/app/LangProvider';

interface ServiceBenefitsProps {
    service: ServiceContent;
}

type IconType = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const SERVICE_ICON: Record<string, IconType> = {
    truck: FaTruck,
    ship: FaShip,
    plane: FaPlane,
    train: FaTrain,
    oversize: FaBox,
    customs: FaFileSignature,
    multimodal: FaShuffle,
};

/** Thin icon per benefit, picked from words in its title (UA and EN). */
const BENEFIT_ICON_RULES: [RegExp, IconType][] = [
    [/DGR|складн|небезпеч|complex|dangerous/i, TbAlertTriangle],
    [/швидк|термін|раніше|speed|urgent|earlier/i, TbClockBolt],
    [/контрол|ETD|статус|control|status/i, TbEye],
    [/документ|дозвол|митн|преференц|document|permit|customs|preferen/i, TbFileCheck],
    [/перевізник|партнер|carrier|partner/i, TbUsers],
    [/вартість|ставк|платеж|cost|rate|price|payment/i, TbCoin],
    [/плануван|planning|schedule/i, TbCalendar],
    [/кріплен|securing|lashing/i, TbLock],
    [/об[’']єдну|consolidat|combine/i, TbStack2],
    [/FCL|LCL|контейнер|container/i, TbBox],
    [/маршрут|географ|route|geograph/i, TbRoute],
    [/склад|кінцев|точк|warehouse|final|destination/i, TbMapPin],
    [/транспорт|партій|transport|batch|fleet/i, TbTruck],
];

function benefitIcon(title: string): IconType {
    return BENEFIT_ICON_RULES.find(([re]) => re.test(title))?.[1] ?? TbCircleCheck;
}

export const ServiceBenefits = ({ service }: ServiceBenefitsProps) => {
    const t = useT();
    const headingId = `service-benefits-${service.slug}`;

    if (!service.benefits.length) {
        return null;
    }

    const heading = service.benefitsHeading ?? t('Що робить нашу логістику ефективною:', 'What makes our logistics effective:');
    const ServiceIcon = SERVICE_ICON[service.iconId] ?? FaTruck;

    return (
        <section className="relative w-full bg-onlan-white py-10 md:py-14 lg:py-20" aria-labelledby={headingId}>
            <div className="container mx-auto">
                <div className="flex w-full items-center justify-start gap-2">
                    <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                        <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                            {t('Переваги', 'Benefits')}
                        </p>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                    <div>
                        <h2
                            id={headingId}
                            className="border-b border-onlan-black pb-4 text-balance text-2xl font-semibold leading-snug text-onlan-black md:text-3xl lg:pb-5 lg:text-4xl"
                        >
                            {heading}
                        </h2>
                        <ServiceIcon className="mt-8 hidden size-16 text-onlan-lime-dark lg:block xl:size-20" aria-hidden />
                    </div>

                    <div>
                        <p className="text-base leading-relaxed text-onlan-black/85 md:text-lg">{service.description}</p>
                        <ul className="mt-6 list-none border-t border-onlan-black/15 p-0 md:mt-8">
                            {service.benefits.map((item) => {
                                const Icon = benefitIcon(item.title);
                                return (
                                    <li key={item.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4 border-b border-onlan-black/10 py-5 md:py-6">
                                        <Icon className="size-8 text-onlan-blue/45" aria-hidden />
                                        <div>
                                            <h3 className="text-lg font-semibold leading-snug text-onlan-blue md:text-xl">{item.title}</h3>
                                            <p className="mt-1.5 text-sm leading-relaxed text-onlan-black/85 md:text-base">{item.description}</p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
