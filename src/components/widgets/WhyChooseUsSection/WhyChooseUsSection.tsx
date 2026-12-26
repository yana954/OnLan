'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Link } from 'react-router';
import { Elements } from '@elements/index.ts';
import WhyChooseUsImage from '@images/WhyChooseUs.webp';
import Title from '@/components/elements/Title';
import { useLang, useT } from '@/components/app/LangProvider';

type Reason = { num: string; lines: string[] };

const REASONS: Record<'uk' | 'en', Reason[]> = {
    uk: [
        { num: '01', lines: ['Контроль на кожному етапі'] },
        { num: '02', lines: ['Перевірка документів до відправки'] },
        { num: '03', lines: ['Пряма комунікація з усіма учасниками'] },
        { num: '04', lines: ['Оперативне реагування в дорозі'] },
        { num: '05', lines: ['Прозорість для клієнта'] },
        { num: '06', lines: ['Комплексний супровід доставки'] },
    ],
    en: [
        { num: '01', lines: ['Control at every stage'] },
        { num: '02', lines: ['Document checks before dispatch'] },
        { num: '03', lines: ['Direct communication with everyone involved'] },
        { num: '04', lines: ['Quick response on the road'] },
        { num: '05', lines: ['Transparency for the client'] },
        { num: '06', lines: ['End-to-end delivery support'] },
    ],
};

const columnLeftNums = new Set(['01', '03', '05']);

function useCountUp(target: number, active: boolean, durationMs = 2000) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!active) {
            return;
        }
        let start: number | null = null;
        let raf = 0;
        const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

        const tick = (now: number) => {
            if (start === null) {
                start = now;
            }
            const t = Math.min((now - start) / durationMs, 1);
            setValue(Math.round(easeOutCubic(t) * target));
            if (t < 1) {
                raf = requestAnimationFrame(tick);
            }
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [active, target, durationMs]);

    return value;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function WhyChooseUsStats() {
    const t = useT();
    const wrapRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const el = wrapRef.current;
        if (!el) {
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActive(true);
                }
            },
            { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const clientsPct = useCountUp(99, active);
    const cargoPct = useCountUp(98, active);

    return (
        <div
            ref={wrapRef}
            className="mt-10 flex w-full flex-col items-end gap-3 overflow-x-hidden md:mt-14"
        >
            {/* Верхня смуга довша; обидві прижаті до правого краю екрана, без container */}
            <div
                className="ml-auto flex w-[92%] flex-col gap-3 rounded-l-2xl py-4 pl-5 pr-5 sm:w-[90%] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pl-10 lg:pr-12"
                style={{ backgroundColor: '#D5E82D' }}
            >
                <span
                    className="text-[clamp(3rem,18vw,7.5rem)] font-bold tabular-nums leading-none text-onlan-blue"
                    aria-live="polite"
                >
                    {clientsPct}%
                </span>
                <p className="max-w-3xl min-w-0 flex-1 text-left text-base font-semibold text-onlan-blue sm:text-lg md:text-xl lg:text-3xl xl:text-[60px]">
                    {t('Задоволених клієнтів', 'Satisfied clients')}
                </p>
            </div>

            <div
                className="ml-auto flex w-[88%] flex-col gap-4 rounded-l-2xl py-4 pl-5 pr-5 sm:w-[85%] lg:flex-row lg:items-center lg:justify-between lg:gap-20 lg:pl-10 lg:pr-12"
                style={{ backgroundColor: '#2D368B' }}
            >
                <span
                    className="shrink-0 text-[clamp(3rem,18vw,7.5rem)] font-bold tabular-nums leading-none text-onlan-lime"
                    aria-live="polite"
                >
                    {cargoPct}%
                </span>
                <p className="max-w-3xl min-w-0 flex-1 text-left text-base font-semibold text-onlan-lime sm:text-lg md:text-xl lg:text-3xl xl:text-[60px]">
                    {t('Вантажів проходить без затримок', 'Shipments delivered without delays')}
                </p>
            </div>
        </div>
    );
}

function ReasonItem({ item }: { item: Reason }) {
    return (
        <li className={`items-center gap-3 sm:gap-4 md:flex md:gap-5 ${Number(item.num) > 4 ? 'hidden' : 'flex'}`}>
            <span
                className="shrink-0 font-bold tabular-nums leading-none text-onlan-blue text-[clamp(2.75rem,9vw,122px)] lg:text-[122px]"
                aria-hidden
            >
                {item.num}
            </span>
            <div className="min-w-0 flex-1 text-[clamp(1rem,2.5vw,24px)] font-semibold leading-snug text-onlan-black lg:text-[24px]">
                {item.lines.map((line, i) => (
                    <span key={`${item.num}-${i}`} className={i > 0 ? 'mt-1 block' : 'block'}>
                        {line}
                    </span>
                ))}
            </div>
        </li>
    );
}

export const WhyChooseUsSection = () => {
    const lang = useLang();
    const t = useT();
    const reasons = REASONS[lang];
    const columnLeft = reasons.filter((r) => columnLeftNums.has(r.num));
    const columnRight = reasons.filter((r) => !columnLeftNums.has(r.num));

    return (
        <section className="w-full py-10" aria-labelledby="why-choose-heading">
            <div className="container mx-auto flex flex-col items-start">
                <div className="flex items-center justify-start gap-2">
                    <div className="w-2 h-2 bg-onlan-lime rounded-full"></div>
                    <div className="py-2 px-4 border border-onlan-black rounded-full">
                        <p className="w-full text-left text-sm font-semibold uppercase tracking-[0.14em] text-onlan-black">
                            {t('Переваги', 'Advantages')}
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex w-full flex-col gap-10 md:mt-8 md:flex-row md:items-stretch md:gap-10 lg:gap-14">
                    <div className="mx-auto h-48 w-full max-w-[400px] overflow-hidden rounded-2xl md:mx-0 md:h-auto">
                        <Image src={WhyChooseUsImage} alt={t('Автотранспорт для доставки вантажів ONLAN', 'ONLAN truck for cargo delivery')} width={400} height={800} className='h-full w-full rounded-2xl object-cover object-center' />
                    </div>
                    <div className="min-w-0 flex-1">
                        <Title
                            id="why-choose-heading"
                            title={t('Як ми працюємо', 'How we work')}
                            type="h2"
                            className="mt-2 w-full min-w-0 max-w-none text-left text-xl! font-bold! leading-snug! text-onlan-black md:mt-3 md:text-2xl! lg:text-4xl! xl:text-[60px]!"
                        />
                        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:gap-x-12">
                            <ul className="flex flex-col gap-6 md:gap-12" role="list">
                                {columnLeft.map((item) => (
                                    <ReasonItem key={item.num} item={item} />
                                ))}
                            </ul>
                            <ul className="flex flex-col gap-6 md:gap-12" role="list">
                                {columnRight.map((item) => (
                                    <ReasonItem key={item.num} item={item} />
                                ))}
                            </ul>
                        </div>

                        <div className="mt-10 md:mt-12">
                            <Link to="/contacts#contact-form" className="inline-flex w-full sm:w-auto">
                                <Elements.Button
                                    variant="primary"
                                    size="md"
                                    className="h-12 w-full justify-center whitespace-nowrap sm:w-auto lg:h-14 lg:px-9"
                                >
                                    <span className="text-base font-semibold md:text-lg">{t('Розрахувати вартість →', 'Get a quote →')}</span>
                                </Elements.Button>
                            </Link>
                        </div>
                    </div>


                </div>
            </div>

            {/* Блок «99% / 98%» прихований: цифри не підтверджені командою. Повернути, коли будуть реальні. */}
            {/* <WhyChooseUsStats /> */}
        </section>
    );
};
