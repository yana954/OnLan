'use client';

import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import type { DirectionContent } from '@/content/directions';
import { useContent } from '@/hooks/useContent';
import { useT } from '@/components/app/LangProvider';
import type { BreadcrumbItem } from '@/lib/routes';
import { SERVICE_STEP_BACKGROUND_BY_SLUG } from '@/components/widgets/ServicesHowItWorksSection/serviceStepBackgrounds';
import { directionPath, servicePath } from '@/lib/routes';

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

const Check = () => (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-onlan-lime" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="8.5" strokeWidth="1.6" />
        <path d="m6.5 10.2 2.4 2.4 4.6-5" />
    </svg>
);

/** One content row: heading on the left, content on the right; same grid for every block. */
function Row({ heading, id, children }: { heading: string; id?: string; children: React.ReactNode }) {
    return (
        <section className="grid gap-4 py-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-10 md:py-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16" aria-labelledby={id}>
            <h2 id={id} className="text-balance text-xl font-bold leading-snug text-onlan-blue md:sticky md:top-28 md:self-start md:text-2xl">
                {heading}
            </h2>
            <div className="min-w-0 max-w-4xl">{children}</div>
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
    const heroImage = SERVICE_STEP_BACKGROUND_BY_SLUG[HERO_SERVICE[direction.slug] ?? 'automotive'];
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

            <article className="w-full bg-onlan-white py-6 md:py-10 lg:py-14">
                <div className="container mx-auto px-4">
                    <div className="divide-y divide-onlan-black/10">
                        {direction.sections.map((section) => (
                            <Row key={section.heading} heading={section.heading}>
                                <div className="max-w-3xl space-y-4">
                                    {section.paragraphs.map((paragraph, index) => (
                                        <p
                                            key={paragraph}
                                            className={`text-base leading-relaxed md:text-lg ${index === 0 ? 'font-medium text-onlan-black' : 'text-onlan-black/75'}`}
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </Row>
                        ))}

                        <Row heading={t('Способи доставки', 'Ways to deliver')}>
                            <ul className={`grid list-none gap-5 p-0 ${direction.terms.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
                                {direction.terms.map((term) => (
                                    <li key={term.mode} className="group relative flex flex-col overflow-hidden rounded-2xl border border-onlan-black/10 bg-onlan-white p-6 transition-shadow hover:shadow-[0_16px_40px_rgba(25,30,70,0.12)]">
                                        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-onlan-lime" />
                                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-onlan-blue/70">{term.time}</p>
                                        <h3 className="mt-3 text-xl font-bold leading-snug text-onlan-black">
                                            <Link to={servicePath(term.serviceSlug)} className="no-underline after:absolute after:inset-0 hover:text-onlan-blue">
                                                {term.mode}
                                            </Link>
                                        </h3>
                                        <p className="mt-2 flex-1 text-base leading-snug text-onlan-black/65">{term.note}</p>
                                        <span className="mt-5 text-sm font-semibold text-onlan-blue">
                                            {t('Про послугу', 'About the service')}{' '}
                                            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 max-w-3xl text-sm text-onlan-black/60">{TERMS_DISCLAIMER}</p>
                        </Row>

                        <Row heading={t('Які документи зазвичай потрібні?', 'Which documents are usually required?')}>
                            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
                                {direction.documents.map((doc) => (
                                    <li key={doc} className="flex items-center gap-3 rounded-xl border border-onlan-blue/15 px-4 py-3.5 text-base leading-snug text-onlan-black/90">
                                        <span className="shrink-0 text-onlan-blue" aria-hidden>✓</span>
                                        <span>{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </Row>

                        <Row heading={t('Часті запитання', 'Frequently asked questions')} id="dir-faq">
                            <div className="divide-y divide-onlan-black/10 border-y border-onlan-black/10">
                                {direction.faq.map((item) => (
                                    <details key={item.question} className="group py-5">
                                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-semibold leading-snug text-onlan-black md:text-lg [&::-webkit-details-marker]:hidden">
                                            {item.question}
                                            <span aria-hidden className="shrink-0 text-2xl font-light leading-none text-onlan-blue transition-transform group-open:rotate-45">+</span>
                                        </summary>
                                        <p className="mt-3 text-base leading-relaxed text-onlan-black/80">{item.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </Row>

                        <Row heading={t('Послуги для цього напрямку', 'Services for this route')}>
                            <ul className="flex list-none flex-wrap gap-2 p-0">
                                {related.map((service) => (
                                    <li key={service.slug}>
                                        <Link
                                            to={servicePath(service.slug)}
                                            className="inline-block rounded-full border border-onlan-blue px-4 py-2 text-sm font-semibold text-onlan-blue no-underline hover:bg-onlan-lavender"
                                        >
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Row>

                        <Row heading={t('Інші напрямки', 'Other routes')}>
                            <ul className="flex list-none flex-wrap gap-2 p-0">
                                {otherDirections.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            to={directionPath(item.slug)}
                                            className="inline-block rounded-full border border-onlan-blue/25 px-4 py-2 text-sm font-semibold text-onlan-blue no-underline hover:bg-onlan-lavender"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Row>
                    </div>
                </div>
            </article>

            <section className="w-full bg-onlan-lavender/60 py-12 text-onlan-black md:py-16">
                <div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:gap-10">
                    <div className="max-w-2xl">
                        <h2 className="text-balance text-2xl font-bold leading-tight text-onlan-blue md:text-4xl">
                            {t('Розрахуємо доставку для вашого вантажу', 'We will calculate delivery for your cargo')}
                        </h2>
                        <p className="mt-3 text-base text-onlan-black/70 md:text-lg">
                            {t('Напишіть маршрут і параметри вантажу — менеджер відповість із розрахунком.', 'Send the route and cargo details and a manager will reply with a quote.')}
                        </p>
                    </div>
                    <Link to="/contacts#contact-form" className="btn btn-lime btn-lg no-underline max-sm:w-full sm:btn-xl">
                        {t('Звʼязатися з нами', 'Contact us')}
                        <span aria-hidden>→</span>
                    </Link>
                </div>
            </section>
        </>
    );
}
