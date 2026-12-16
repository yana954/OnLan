'use client';

import Image from 'next/image';
import { Link } from '@/lib/router';
import { useT } from '@/components/app/LangProvider';

export interface MobileServiceCardItem {
    slug: string;
    title: string;
    description: string;
    image: string;
}

type Props = {
    items: MobileServiceCardItem[];
    /** `stack` = vertical list (home), `scroll` = horizontal snap row. */
    layout?: 'stack' | 'scroll';
    className?: string;
};

/** Compact phone-only replacement for the full-screen sticky service panels. */
export function MobileServiceCards({ items, layout = 'stack', className = '' }: Props) {
    const t = useT();
    const list =
        layout === 'scroll'
            ? 'flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            : 'grid grid-cols-1 gap-3';
    return (
        <ul className={`${list} list-none p-0 ${className}`}>
            {items.map((item) => (
                <li key={item.slug} className={layout === 'scroll' ? 'w-[78%] shrink-0 snap-start' : ''}>
                    <Link
                        to={`/services/${item.slug}`}
                        className="flex h-full flex-col overflow-hidden rounded-2xl border border-onlan-blue/15 bg-onlan-white no-underline"
                    >
                        <span className="relative block h-32 w-full bg-onlan-blue">
                            <Image src={item.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 80vw, 320px" />
                        </span>
                        <span className="flex flex-1 flex-col gap-1 p-4">
                            <span className="text-lg font-semibold leading-snug text-onlan-black">{item.title}</span>
                            <span className="line-clamp-3 text-sm leading-snug text-onlan-black/70">{item.description}</span>
                            <span className="mt-2 text-sm font-semibold text-onlan-blue">{t('Детальніше', 'Learn more')} →</span>
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
