import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import { getContent } from '@/content';
import { formatDate, readingMinutes } from '@/lib/format';
import { BLOG_IMAGE_BY_SLUG } from '@/lib/images';
import { pick, type Lang } from '@/lib/i18n';
import type { BreadcrumbItem } from '@/lib/routes';
import { blogPath } from '@/lib/routes';

type Props = {
    breadcrumbs: BreadcrumbItem[];
    lang: Lang;
};

/** `/blog` — list of articles. Server-rendered. */
export default function BlogPage({ breadcrumbs, lang }: Props) {
    const { blog } = getContent(lang);
    const t = <T,>(uk: T, en: T) => pick(lang, uk, en);

    return (
        <section className="w-full bg-onlan-white py-10 md:py-14 lg:py-20">
            <div className="container mx-auto px-4">
                <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                <div className="mt-6 flex w-full items-center justify-start gap-2">
                    <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-3 py-1.5 md:px-4 md:py-2">
                        <p className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-onlan-black md:text-sm">
                            {t('Блог', 'Blog')}
                        </p>
                    </div>
                </div>

                <h1 className="mt-4 max-w-4xl text-balance text-3xl font-bold leading-tight text-onlan-black md:mt-6 md:text-4xl lg:text-5xl">
                    {t('Логістика простими словами', 'Logistics in plain words')}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-onlan-black/80 md:mt-6 md:text-lg">
                    {t(
                        'Короткі статті про те, як обрати спосіб доставки, підготувати документи та не помилитися з умовами поставки.',
                        'Short articles on choosing a delivery mode, preparing documents and getting delivery terms right.',
                    )}
                </p>

                <ul className="mt-10 grid list-none grid-cols-1 gap-5 p-0 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {blog.map((post) => {
                        const minutes = readingMinutes([post.lead, ...post.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])])]);
                        return (
                            <li key={post.slug} className="h-full">
                                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-onlan-black/10 bg-onlan-white transition-shadow hover:shadow-[0_12px_36px_rgba(25,30,70,0.12)]">
                                    {BLOG_IMAGE_BY_SLUG[post.slug] && (
                                        <Link to={blogPath(post.slug)} tabIndex={-1} aria-hidden>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={BLOG_IMAGE_BY_SLUG[post.slug]}
                                                alt=""
                                                loading="lazy"
                                                className="aspect-[16/9] w-full object-cover"
                                            />
                                        </Link>
                                    )}
                                    <div className="flex flex-1 flex-col p-6 md:p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80">{post.category}</p>
                                    <h2 className="mt-3 text-balance text-xl font-semibold leading-snug text-onlan-black">
                                        <Link to={blogPath(post.slug)} className="no-underline transition-colors hover:text-onlan-blue">
                                            {post.title}
                                        </Link>
                                    </h2>
                                    <p className="mt-3 flex-1 text-sm leading-relaxed text-onlan-black/75 md:text-base">{post.lead}</p>
                                    <p className="mt-5 text-sm text-onlan-black/55">
                                        {formatDate(post.date, lang)} · {minutes} {t('хв читання', 'min read')}
                                    </p>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
