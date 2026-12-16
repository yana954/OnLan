'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useContent } from '@/hooks/useContent';
import { useT } from '@/components/app/LangProvider';

type StoryStep =
    | { id: string; type: 'quote' }
    | { id: string; type: 'subtitle' }
    | { id: string; type: 'paragraph'; text: string };

function buildSteps(paragraphs: readonly string[]): StoryStep[] {
    return [
        { id: 'quote', type: 'quote' },
        { id: 'subtitle', type: 'subtitle' },
        ...paragraphs.map((text, index) => ({
            id: `paragraph-${index}`,
            type: 'paragraph' as const,
            text,
        })),
    ];
}

function StoryStepContent({ step }: { step: StoryStep }) {
    const { storytellScroll: ABOUT_US_STORYTELL_SCROLL } = useContent();
    if (step.type === 'quote') {
        return (
            <div className="flex flex-col items-center">
                <h2 className="max-w-4xl text-balance text-3xl font-semibold leading-tight text-onlan-black md:text-5xl lg:text-[56px] lg:leading-[1.12]">
                    {ABOUT_US_STORYTELL_SCROLL.quote}
                </h2>

                <div className="mt-10 flex items-center gap-4 md:mt-12">
                    <div className="size-12 shrink-0 rounded-full bg-onlan-lime md:size-14" />
                    <div className="text-left">
                        <p className="text-lg font-semibold text-onlan-black md:text-xl">
                            {ABOUT_US_STORYTELL_SCROLL.authorName}
                        </p>
                        <p className="mt-1 text-sm font-medium uppercase tracking-[0.14em] text-onlan-blue md:text-base">
                            {ABOUT_US_STORYTELL_SCROLL.authorRole}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (step.type === 'subtitle') {
        return (
            <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-onlan-blue md:text-sm">
                    {ABOUT_US_STORYTELL_SCROLL.rightEyebrow}
                </p>
                <p className="mt-5 text-balance text-2xl font-semibold leading-snug text-onlan-black md:text-3xl lg:text-4xl">
                    {ABOUT_US_STORYTELL_SCROLL.subtitle}
                </p>
            </div>
        );
    }

    return (
        <p className="max-w-3xl text-balance text-lg leading-relaxed text-onlan-black/85 md:text-xl md:leading-8 lg:text-2xl">
            {step.text}
        </p>
    );
}

function AboutUsStorytellMobile() {
    const { storytellScroll: S } = useContent();
    const t = useT();
    const [expanded, setExpanded] = useState(false);

    return (
        <section className="container mx-auto px-4 py-10 md:hidden" aria-labelledby="about-us-storytell-mobile-heading">
            <div className="flex items-center gap-2">
                <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                <div className="rounded-full border border-onlan-black px-3 py-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black">{S.eyebrow}</p>
                </div>
            </div>
            <h2 id="about-us-storytell-mobile-heading" className="mt-6 text-balance text-2xl font-semibold leading-tight text-onlan-black">
                {S.quote}
            </h2>
            <div className="mt-5 flex items-center gap-3">
                <div className="size-10 shrink-0 rounded-full bg-onlan-lime" />
                <div>
                    <p className="text-base font-semibold text-onlan-black">{S.authorName}</p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-onlan-blue">{S.authorRole}</p>
                </div>
            </div>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-onlan-blue">{S.rightEyebrow}</p>
            <p className="mt-3 text-balance text-xl font-semibold leading-snug text-onlan-black">{S.subtitle}</p>
            <div className="mt-5 flex flex-col gap-4">
                {S.paragraphs.map((text, index) => (
                    <p
                        key={index}
                        className={`text-base leading-relaxed text-onlan-black/85 ${!expanded && index >= 2 ? 'hidden' : ''}`}
                    >
                        {text}
                    </p>
                ))}
            </div>
            {S.paragraphs.length > 2 && !expanded && (
                <button type="button" className="btn btn-outline mt-6 w-full" onClick={() => setExpanded(true)}>
                    {t('Читати далі', 'Read more')}
                </button>
            )}
        </section>
    );
}

export function AboutUsStorytellScrollSection() {
    const { storytellScroll: ABOUT_US_STORYTELL_SCROLL } = useContent();
    const STORY_STEPS = useMemo(() => buildSteps(ABOUT_US_STORYTELL_SCROLL.paragraphs), [ABOUT_US_STORYTELL_SCROLL]);
    const headingId = 'about-us-storytell-scroll-heading';
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);

    const updateActiveStep = useCallback(() => {
        const scrollArea = scrollAreaRef.current;
        if (!scrollArea) {
            return;
        }

        const rect = scrollArea.getBoundingClientRect();
        const stepHeight = window.innerHeight;

        if (rect.top > 0) {
            setActiveStep(0);
            return;
        }

        if (rect.bottom <= stepHeight) {
            setActiveStep(STORY_STEPS.length - 1);
            return;
        }

        const progress = -rect.top;
        const nextStep = Math.min(
            STORY_STEPS.length - 1,
            Math.max(0, Math.floor(progress / stepHeight)),
        );

        setActiveStep(nextStep);
    }, []);

    useEffect(() => {
        updateActiveStep();
        window.addEventListener('scroll', updateActiveStep, { passive: true });
        window.addEventListener('resize', updateActiveStep);

        return () => {
            window.removeEventListener('scroll', updateActiveStep);
            window.removeEventListener('resize', updateActiveStep);
        };
    }, [updateActiveStep]);

    return (
        <>
        <AboutUsStorytellMobile />
        <section className="relative hidden w-full bg-onlan-white md:block" aria-labelledby={headingId}>
            <div
                ref={scrollAreaRef}
                className="relative"
                style={{ height: `${STORY_STEPS.length * 100}vh` }}
            >
                <div className="sticky top-0 flex h-[100dvh] min-h-[520px] flex-col">
                    <div className="container mx-auto shrink-0 px-4 pt-8 md:pt-12 lg:pt-16">
                        <div className="flex w-full items-center justify-start gap-2">
                            <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                            <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                                <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                                    {ABOUT_US_STORYTELL_SCROLL.eyebrow}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex flex-1 items-center justify-center px-4">
                        <div className="relative mx-auto flex min-h-[280px] w-full max-w-4xl items-center justify-center text-center md:min-h-[360px]">
                            {STORY_STEPS.map((step, index) => {
                                const isActive = activeStep === index;

                                return (
                                    <div
                                        key={step.id}
                                        id={index === 0 ? headingId : undefined}
                                        className={`absolute inset-x-0 mx-auto flex justify-center transition-all duration-700 ease-out ${
                                            isActive
                                                ? 'translate-y-0 opacity-100'
                                                : 'pointer-events-none translate-y-8 opacity-0'
                                        }`}
                                        aria-hidden={!isActive}
                                    >
                                        <StoryStepContent step={step} />
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
                            {STORY_STEPS.map((step, index) => (
                                <span
                                    key={step.id}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                        activeStep === index
                                            ? 'w-8 bg-onlan-blue'
                                            : 'w-1.5 bg-onlan-black/15'
                                    }`}
                                    aria-hidden
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}
