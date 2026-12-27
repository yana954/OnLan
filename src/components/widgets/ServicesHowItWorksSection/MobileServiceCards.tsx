'use client';

import Image from 'next/image';
import { Link } from '@/lib/router';
import { HScroll } from '@/components/elements/HScroll';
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
    /** Keep the horizontal strip (with hints) on desktop too. */
    desktop?: boolean;
};

/** Compact phone-only replacement for the full-screen sticky service panels. */
export function MobileServiceCards({ items, layout = 'stack', className = '', desktop = false }: Props) {
    const t = useT();
    const list =
        layout === 'scroll'
            ? 'flex scroll-px-4 snap-x snap-mandatory gap-3 md:gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            : 'grid grid-cols-1 gap-3';
    const Wrap = ({ children }: { children: React.ReactNode }) =>
        layout === 'scroll' ? (
            <HScroll className={`${list} -mx-4 list-none px-4 ${className}`} hideFrom={desktop ? '' : 'md:hidden'}>
                {children}
            </HScroll>
        ) : (
            <ul className={`${list} list-none p-0 ${className}`}>{children}</ul>
        );
    return (
        <Wrap>
            {items.map((item) => (
                <li key={item.slug} className={layout === 'scroll' ? `w-[78%] shrink-0 snap-start ${desktop ? 'md:min-w-[340px] md:flex-1' : ''}` : ''}>
                    <Link
                        to={`/services/${item.slug}`}
                        className="flex h-full flex-col overflow-hidden rounded-2xl border border-onlan-blue/15 bg-onlan-white no-underline"
                    >
                        <span className="relative block aspect-[16/9] w-full bg-onlan-blue">
                            <Image src={item.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 85vw, (max-width: 1280px) 50vw, 600px" />
                        </span>
                        <span className="flex flex-1 flex-col gap-1 p-4">
                            <span className="text-lg font-semibold leading-snug text-onlan-black">{item.title}</span>
                            <span className="line-clamp-3 text-sm leading-snug text-onlan-black/70">{item.description}</span>
                            <span className="mt-2 text-sm font-semibold text-onlan-blue">{t('Детальніше', 'Learn more')} →</span>
                        </span>
                    </Link>
                </li>
            ))}
        </Wrap>
    );
}
