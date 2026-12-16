'use client';

import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import CaseCard from '@/components/elements/CaseCard';
import { collectCases } from '@/lib/cases';
import type { DirectionContent } from '@/content/directions';
import { useContent } from '@/hooks/useContent';
import { useT } from '@/components/app/LangProvider';
import type { BreadcrumbItem } from '@/lib/routes';
import { SERVICE_STEP_BACKGROUND_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepBackgrounds';
import { directionPath, servicePath } from '@/lib/routes';
import imgChina from '@images/directions/china.webp';
import { ServiceFaq } from '@/components/widgets/ServiceTemplate/ServiceFaq';
import { MobileServiceCards } from '@/components/widgets/ServicesHowItWorksSection/MobileServiceCards';
import { HowItWork } from '@/components/widgets/HowItWork/HowItWork';
import { SERVICE_STEP_PANEL_IMAGE_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepPanelImages';

type Props = {
    direction: DirectionContent;
    breadcrumbs: BreadcrumbItem[];
};

/** Which service photo backs each direction hero (existing site images). */
const HERO_SERVICE: Record<string, 'automotive' | 'sea-container' | 'air' | 'rail'> = {
    china: 'sea-container',
    europe: 'automotive',
    usa: 'air',
    ukraine: 'rail',
};

/** Generated direction photos; directions without one fall back to a service photo. */
const DIRECTION_HERO_IMAGE: Record<string, string> = {
    china: imgChina,
};

const DOC_ICON_PATHS: Record<string, string[]> = {
    file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
    pen: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z'],
    award: ['M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M15.5 12.9 17 22l-5-3-5 3 1.5-9.1'],
    truck: ['M10 17h4V5H2v12h3', 'M20 17h2v-3.3a4 4 0 0 0-1.2-2.9L19 9h-5', 'M7.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
    barcode: ['M3 5v14', 'M7 5v14', 'M11 5v14', 'M15 5v14', 'M19 5v14', 'M21 5v14'],
    alert: ['M12 3 2 20h20z', 'M12 10v4', 'M12 17h.01'],
};

function docIconKey(doc: string): string {
    const d = doc.toLowerCase();
    if (/cmr|накладн|транспортн|перевізник/.test(d)) return 'truck';
    if (/контракт|специфік|contract/.test(d)) return 'pen';
    if (/сертифікат|eur\.1|походження/.test(d)) return 'award';
    if (/код|укт/.test(d)) return 'barcode';
    if (/особлив|adr|реф/.test(d)) return 'alert';
    return 'file';
}

const Check = () => (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-onlan-lime" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="8.5" strokeWidth="1.6" />
        <path d="m6.5 10.2 2.4 2.4 4.6-5" />
    </svg>
);

/** Section header in the site style: dot + pill label, then the heading. */
function Block({ eyebrow, heading, id, children }: { eyebrow: string; heading: string; id?: string; children: React.ReactNode }) {
    return (
        <section className="py-10 md:py-14" aria-labelledby={id}>
            <div className="flex items-center gap-2">
                <span className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                <span className="rounded-full border border-onlan-black px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:px-4 md:py-2 md:text-sm">
                    {eyebrow}
                </span>
            </div>
            <h2 id={id} className="mt-4 max-w-3xl text-balance text-2xl font-bold leading-tight text-onlan-black md:mt-5 md:text-4xl">
                {heading}
            </h2>
            <div className="mt-8 md:mt-10">{children}</div>
        </section>
    );
}

/**
 * `/directions/[slug]` — посадкова сторінка напрямку. Серверний рендер: увесь
 * текст, таблиця та FAQ є в HTML без JavaScript (FAQ — нативні <details>).
 */
export default function DirectionDetailPage({ direction, breadcrumbs }: Props) {
    const t = useT();
    const { services: SERVICES, directions: DIRECTIONS, termsDisclaimer: TERMS_DISCLAIMER } = useContent();
    const related = direction.related
        .map((slug) => SERVICES.find((service) => service.slug === slug))
        .filter((service): service is (typeof SERVICES)[number] => Boolean(service));
    const cases = collectCases(SERVICES).filter((entry) => direction.caseIds?.includes(entry.id));
    const heroImage = DIRECTION_HERO_IMAGE[direction.slug] ?? SERVICE_STEP_BACKGROUND_BY_SLUG[HERO_SERVICE[direction.slug] ?? 'automotive'];
    const otherDirections = DIRECTIONS.filter((item) => item.slug !== direction.slug);

    return (
        <>
            <section className="relative w-full overflow-hidden bg-onlan-blue text-onlan-white">
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
                    <div className="absolute inset-0 bg-linear-to-r from-[#2D368B] from-15% via-[#2D368B]/85 via-55% to-[#1a2058]/70" />
                </div>
                <div className="relative container mx-auto px-4 py-10 md:py-14 lg:py-20">
                    <Breadcrumbs items={breadcrumbs} className="text-onlan-white" />
                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
                        <div>
                            <h1 className="text-balance text-3xl font-bold leading-[1.1] md:text-4xl lg:text-5xl">{direction.title}</h1>
                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-onlan-lavender md:text-lg">{direction.lead}</p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link to="/contacts#contact-form" className="btn btn-lime btn-lg no-underline max-sm:w-full sm:btn-xl">
                                    {t('Отримати розрахунок доставки', 'Get a delivery quote')}
                                    <span aria-hidden>→</span>
                                </Link>
                            </div>
                        </div>
                        <aside className="rounded-3xl border border-onlan-white/20 bg-onlan-white/10 p-6 backdrop-blur-md md:p-8" aria-label={t('Коротко', 'At a glance')}>
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-onlan-lime">{t('Коротко', 'At a glance')}</p>
                            <ul className="mt-5 grid list-none gap-4 p-0">
                                {direction.quick.map((fact) => (
                                    <li key={fact} className="flex gap-3 text-base leading-snug md:text-lg">
                                        <Check />
                                        <span>{fact}</span>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </div>
                </div>
            </section>

            <article className="w-full bg-onlan-white py-4 md:py-8">
                <div className="container mx-auto px-4">
                    <Block eyebrow={t('Відповіді', 'Answers')} heading={t('Коротко про головне', 'The essentials')}>
                        <ul className="list-none border-b border-onlan-black/10 p-0">
                            {direction.sections.map((section) => (
                                <li key={section.heading} className="border-t border-onlan-black/10 py-6 md:py-8 lg:py-10">
                                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
                                        <h3 className="text-balance text-xl font-semibold leading-snug text-onlan-black lg:text-2xl">{section.heading}</h3>
                                        <div className="max-w-3xl">
                                            {section.paragraphs.map((paragraph, i) => (
                                                <p key={paragraph} className={`text-sm leading-relaxed md:text-base lg:text-lg ${i === 0 ? 'text-onlan-black/85' : 'mt-3 text-onlan-black/65'}`}>
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Block>

                </div>
            </article>

            <section className="container mx-auto px-4 py-8 md:hidden">
                <h2 className="mb-4 text-2xl font-bold text-onlan-blue">{t('Способи доставки', 'Ways to deliver')}</h2>
                <MobileServiceCards
                    layout="scroll"
                    items={direction.terms.map((term) => ({
                        slug: term.serviceSlug,
                        title: term.mode,
                        description: `${term.time}. ${term.note}`,
                        image: SERVICE_STEP_PANEL_IMAGE_BY_SLUG[term.serviceSlug as keyof typeof SERVICE_STEP_PANEL_IMAGE_BY_SLUG],
                    }))}
                />
            </section>
            <div className="relative hidden w-full md:block">
                {direction.terms.map((term, index) => {
                    const slug = term.serviceSlug as keyof typeof SERVICE_STEP_BACKGROUND_BY_SLUG;
                    return (
                        <HowItWork
                            key={term.mode}
                            number={String(index + 1).padStart(2, '0')}
                            slug={term.serviceSlug}
                            tagLabel={t('Способи доставки', 'Ways to deliver')}
                            title={term.mode}
                            description={`${term.time}. ${term.note}`}
                            iconId="truck"
                            index={index}
                            total={direction.terms.length}
                            backgroundImageSrc={SERVICE_STEP_BACKGROUND_BY_SLUG[slug]}
                            panelImageSrc={SERVICE_STEP_PANEL_IMAGE_BY_SLUG[slug]}
                        />
                    );
                })}
            </div>

            <article className="w-full bg-onlan-white py-4 md:py-8">
                <div className="container mx-auto px-4">
                    <p className="mt-10 max-w-3xl text-sm text-onlan-black/60">{TERMS_DISCLAIMER}</p>

                    {cases.length > 0 && (
                        <Block eyebrow={t('Кейси', 'Case studies')} heading={t('Приклади з практики', 'Examples from practice')}>
                            <ul className="grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                                {cases.map((entry) => (
                                    <li key={entry.id} className="h-full">
                                        <CaseCard entry={entry} as="h3" readLabel={t('Читати кейс', 'Read the case')} />
                                    </li>
                                ))}
                            </ul>
                            <Link to="/cases" className="btn btn-outline mt-8 inline-flex no-underline">
                                {t('Усі кейси', 'All case studies')}
                                <span aria-hidden>→</span>
                            </Link>
                        </Block>
                    )}

                    <Block eyebrow={t('Документи', 'Documents')} heading={t('Які документи зазвичай потрібні?', 'Which documents are usually required?')}>
                        <ul className="grid list-none gap-4 p-0 [grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))]">
                            {direction.documents.map((doc) => (
                                <li key={doc} className="flex flex-col rounded-2xl border border-onlan-blue/15 bg-onlan-white p-6 md:p-7">
                                    <span className="flex size-14 items-center justify-center rounded-2xl bg-onlan-lavender/60 text-onlan-blue" aria-hidden>
                                        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            {DOC_ICON_PATHS[docIconKey(doc)].map((d) => (
                                                <path key={d} d={d} />
                                            ))}
                                        </svg>
                                    </span>
                                    <span className="mt-5 text-base font-semibold leading-snug text-onlan-black md:text-lg">{doc}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 max-w-3xl text-sm text-onlan-black/60">
                            {t('Точний перелік залежить від вантажу. Менеджер підкаже, що підготувати.', 'The exact list depends on the cargo. A manager will tell you what to prepare.')}
                        </p>
                    </Block>


                    <section className="grid gap-8 border-t border-onlan-black/10 py-10 md:grid-cols-2 md:py-12">
                        <div>
                            <h2 className="text-xl font-bold text-onlan-blue md:text-2xl">{t('Послуги для цього напрямку', 'Services for this route')}</h2>
                            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                                {related.map((service) => (
                                    <li key={service.slug}>
                                        <Link to={servicePath(service.slug)} className="inline-block rounded-full border border-onlan-blue px-4 py-2 text-sm font-semibold text-onlan-blue no-underline hover:bg-onlan-lavender">
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-onlan-blue md:text-2xl">{t('Інші напрямки', 'Other routes')}</h2>
                            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                                {otherDirections.map((item) => (
                                    <li key={item.slug}>
                                        <Link to={directionPath(item.slug)} className="inline-block rounded-full border border-onlan-blue/25 px-4 py-2 text-sm font-semibold text-onlan-blue no-underline hover:bg-onlan-lavender">
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </div>
            </article>

            <ServiceFaq service={{ slug: `direction-${direction.slug}`, faq: direction.faq }} />

            <section className="container mx-auto px-4 pb-12 md:pb-20">
                <div className="relative overflow-hidden rounded-3xl bg-onlan-blue px-6 py-10 text-onlan-white md:px-14 md:py-16">
                    <svg
                        aria-hidden
                        viewBox="0 0 400 400"
                        className="pointer-events-none absolute -right-24 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 text-onlan-white/25 md:-right-10 md:h-[34rem] md:w-[34rem]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                    >
                        <circle cx="200" cy="200" r="190" />
                        <ellipse cx="200" cy="200" rx="190" ry="70" />
                        <ellipse cx="200" cy="200" rx="190" ry="130" />
                        <ellipse cx="200" cy="200" rx="70" ry="190" />
                        <ellipse cx="200" cy="200" rx="130" ry="190" />
                        <line x1="10" y1="200" x2="390" y2="200" />
                        <line x1="200" y1="10" x2="200" y2="390" />
                        <path d="M70 250 Q140 120 250 150 T330 110" className="route-flow text-onlan-lime" stroke="#d5e82d" strokeWidth="2.5" strokeDasharray="6 8" />
                        <circle cx="70" cy="250" r="6" fill="#d5e82d" stroke="none" />
                        <circle cx="330" cy="110" r="6" fill="#d5e82d" stroke="none" />
                    </svg>
                    <div className="relative z-10 max-w-xl">
                        <h2 className="text-balance text-2xl font-bold leading-tight md:text-4xl">
                            {t('Розрахуємо доставку для вашого вантажу', 'We will calculate delivery for your cargo')}
                        </h2>
                        <p className="mt-4 text-base text-onlan-white/80 md:text-lg">
                            {t(
                                'Напишіть маршрут і параметри вантажу — менеджер відповість із розрахунком. За вантаж відповідає жива людина, на зв’язку цілодобово.',
                                'Send the route and cargo details and a manager will reply with a quote. A real person is responsible for your cargo and in touch 24/7.',
                            )}
                        </p>
                        <Link to="/contacts#contact-form" className="btn btn-lime btn-lg mt-8 no-underline max-sm:w-full sm:btn-xl">
                            {t('Звʼязатися з нами', 'Contact us')}
                            <span aria-hidden>→</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
