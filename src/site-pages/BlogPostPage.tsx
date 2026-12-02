import { Link } from '@/lib/router';
import Breadcrumbs from '@/components/elements/Breadcrumbs';
import type { BlogPost } from '@/content/blog';
import { getContent } from '@/content';
import { formatDate, readingMinutes } from '@/lib/format';
import { BLOG_IMAGE_BY_SLUG } from '@/lib/images';
import { pick, type Lang } from '@/lib/i18n';
import type { BreadcrumbItem } from '@/lib/routes';
import { blogPath, servicePath } from '@/lib/routes';

type Props = {
    post: BlogPost;
    breadcrumbs: BreadcrumbItem[];
    lang: Lang;
};

/** `/blog/[slug]` — one article. Server-rendered, no client JavaScript. */
export default function BlogPostPage({ post, breadcrumbs, lang }: Props) {
    const { blog, services } = getContent(lang);
    const t = <T,>(uk: T, en: T) => pick(lang, uk, en);
    const service = services.find((item) => item.slug === post.serviceSlug);
    const more = blog.filter((item) => item.slug !== post.slug).slice(0, 2);
    const minutes = readingMinutes([post.lead, ...post.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])])]);

    return (
        <article className="w-full bg-onlan-white py-10 md:py-14 lg:py-20">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl">
                    <Breadcrumbs items={breadcrumbs} className="text-onlan-black" />

                    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80">{post.category}</p>
                    <h1 className="mt-3 text-balance text-3xl font-bold leading-tight text-onlan-black md:text-4xl lg:text-[42px]">
                        {post.title}
                    </h1>
                    <p className="mt-4 text-sm text-onlan-black/55">
                        {formatDate(post.date, lang)} · {minutes} {t('хв читання', 'min read')} · {t('Команда ONLAN', 'The ONLAN team')}
                    </p>

                    {BLOG_IMAGE_BY_SLUG[post.slug] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={BLOG_IMAGE_BY_SLUG[post.slug]}
                            alt=""
                            className="mt-8 aspect-[16/8] w-full rounded-2xl object-cover"
                        />
                    )}

                    <p className="mt-8 text-lg font-medium leading-relaxed text-onlan-black md:text-xl">{post.lead}</p>

                    {post.sections.map((section) => (
                        <section key={section.heading} className="mt-10">
                            <h2 className="text-2xl font-bold leading-snug text-onlan-blue md:text-[28px]">{section.heading}</h2>
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph} className="mt-4 text-base leading-relaxed text-onlan-black/90 md:text-lg">
                                    {paragraph}
                                </p>
                            ))}
                            {section.list && (
                                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-onlan-black/90 md:text-lg">
                                    {section.list.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    <div className="mt-12 rounded-2xl border border-onlan-black/10 p-6 md:p-8">
                        <p className="text-xl font-semibold text-onlan-black">
                            {t('Потрібен розрахунок для вашого вантажу?', 'Need a quote for your cargo?')}
                        </p>
                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link to="/contacts#contact-form" className="btn btn-lime btn-lg no-underline max-sm:w-full">
                                {t('Залишити заявку', 'Request a quote')}
                            </Link>
                            {service && (
                                <Link
                                    to={servicePath(service.slug)}
                                    className="font-semibold text-onlan-blue underline-offset-4 hover:underline"
                                >
                                    {service.title} →
                                </Link>
                            )}
                        </div>
                    </div>

                    {more.length > 0 && (
                        <section className="mt-12" aria-label={t('Читайте також', 'Read next')}>
                            <h2 className="text-xl font-bold text-onlan-black md:text-2xl">{t('Читайте також', 'Read next')}</h2>
                            <ul className="mt-4 grid list-none gap-3 p-0">
                                {more.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            to={blogPath(item.slug)}
                                            className="font-semibold text-onlan-blue underline-offset-4 hover:underline md:text-lg"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </div>
        </article>
    );
}
