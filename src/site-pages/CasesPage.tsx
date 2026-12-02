import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import { getContent } from '@/content';
import { collectCases } from '@/lib/cases';
import { caseImage } from '@/lib/images';
import { pick, type Lang } from '@/lib/i18n';
import type { BreadcrumbItem } from '@/lib/routes';
import { servicePath } from '@/lib/routes';

type Props = {
    breadcrumbs: BreadcrumbItem[];
    lang: Lang;
};

/**
 * `/cases` — every real case from the service pages in one place. Server-rendered,
 * full text is in the HTML.
 */
export default function CasesPage({ breadcrumbs, lang }: Props) {
    const { services } = getContent(lang);
    const cases = collectCases(services);
    const t = <T,>(uk: T, en: T) => pick(lang, uk, en);

    return (
        <section className="w-full bg-onlan-white py-10 md:py-14 lg:py-20">
            <div className="container mx-auto px-4">
                <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                <div className="mt-6 flex w-full items-center justify-start gap-2">
                    <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                        <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                            {t('Кейси', 'Case studies')}
                        </p>
                    </div>
                </div>

                <h1 className="mt-4 max-w-4xl text-balance text-3xl font-bold leading-tight text-onlan-black md:mt-6 md:text-4xl lg:text-5xl">
                    {t('Як ми вирішуємо складні ситуації', 'How we solve difficult situations')}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-onlan-black/80 md:mt-6 md:text-lg">
                    {t(
                        'Короткі історії з нашої практики: що пішло не за планом і яке рішення знайшла команда.',
                        'Short stories from our practice: what did not go to plan and what solution the team found.',
                    )}
                </p>

                <ul className="mt-10 grid list-none grid-cols-1 gap-5 p-0 md:mt-12 lg:grid-cols-2 lg:gap-6">
                    {cases.map(({ id, service, item }) => {
                        const image = caseImage(service.slug, Number(id.split('-').pop()) - 1);
                        return (
                        <li key={id} id={id} className="scroll-mt-28">
                            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-onlan-black/10 bg-onlan-white">
                                {image && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={image}
                                        alt=""
                                        loading="lazy"
                                        className="aspect-[16/6] w-full object-cover"
                                    />
                                )}
                                <div className="flex flex-1 flex-col p-6 md:p-8">
                                <Link
                                    to={servicePath(service.slug)}
                                    className="w-fit text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80 no-underline hover:text-onlan-blue"
                                >
                                    {service.tagLabel}
                                </Link>
                                <h2 className="mt-3 text-balance text-xl font-semibold leading-snug text-onlan-black md:text-2xl">
                                    {item.title}
                                </h2>
                                {item.route && (
                                    <p className="mt-2 text-sm font-medium leading-snug text-onlan-black/55">{item.route}</p>
                                )}

                                <div className="mt-5 space-y-4 text-sm leading-relaxed text-onlan-black/80 md:text-base">
                                    <div>
                                        {(item.situationLabel ?? t('Ситуація', 'Situation')) && (
                                            <p className="font-semibold text-onlan-black">
                                                {item.situationLabel ?? t('Ситуація', 'Situation')}
                                            </p>
                                        )}
                                        <p className="mt-1">{item.situation}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-onlan-black">
                                            {item.solutionLabel ?? t('Рішення', 'Solution')}
                                        </p>
                                        <p className="mt-1">{item.solution}</p>
                                    </div>
                                    {item.result && (
                                        <div>
                                            <p className="font-semibold text-onlan-black">{t('Результат', 'Result')}</p>
                                            <p className="mt-1">{item.result}</p>
                                        </div>
                                    )}
                                </div>
                                </div>
                            </article>
                        </li>
                        );
                    })}
                </ul>

                <p className="mt-10 text-base text-onlan-black/85 md:mt-12 md:text-lg">
                    {t('Схожа ситуація з вашим вантажем?', 'A similar situation with your cargo?')}{' '}
                    <Link to="/contacts#contact-form" className="font-semibold text-onlan-blue underline underline-offset-4">
                        {t('Напишіть нам', 'Write to us')}
                    </Link>
                    {t(' — обговоримо, як діяти.', ' — we will discuss what to do.')}
                </p>
            </div>
        </section>
    );
}
