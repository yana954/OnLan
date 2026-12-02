import { Link } from '@/lib/router';
import { caseSummary, type CaseEntry } from '@/lib/cases';
import { caseImage } from '@/lib/images';
import { casePath } from '@/lib/routes';

/** Compact case teaser: photo, service tag, title, one-line outcome. The whole card is the link. */
export default function CaseCard({ entry, readLabel, as: Heading = 'h2' }: { entry: CaseEntry; readLabel: string; as?: 'h2' | 'h3' }) {
    const { id, service, item } = entry;
    const image = caseImage(service.slug, Number(id.split('-').pop()) - 1);

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-onlan-black/10 bg-onlan-white transition-shadow hover:shadow-[0_12px_36px_rgba(25,30,70,0.14)]">
            {image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            )}
            <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-onlan-blue/80">{service.tagLabel}</p>
                <Heading className="mt-2 line-clamp-3 text-balance text-lg font-semibold leading-snug text-onlan-black md:text-xl">
                    <Link to={casePath(id)} className="no-underline after:absolute after:inset-0 hover:text-onlan-blue">
                        {item.title}
                    </Link>
                </Heading>
                <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-onlan-black/65 md:text-base">
                    {caseSummary(item)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-onlan-blue">
                    {readLabel}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
            </div>
        </article>
    );
}
