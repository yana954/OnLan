'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Props = {
    as?: 'ul' | 'ol';
    /** Classes of the scrolling list itself. */
    className: string;
    /** Tailwind class that hides the hints where the list stops scrolling, e.g. `md:hidden`. */
    hideFrom?: string;
    children: ReactNode;
};

/**
 * Horizontal scroller with hints: a fade + arrow on the right edge (disappear at the end)
 * and progress dots below. Hints exist only where the list actually scrolls.
 */
export function HScroll({ as: Tag = 'ul', className, hideFrom = 'md:hidden', children }: Props) {
    const ref = useRef<HTMLUListElement & HTMLOListElement>(null);
    const [index, setIndex] = useState(0);
    const [count, setCount] = useState(0);
    const [atEnd, setAtEnd] = useState(false);
    const [scrollable, setScrollable] = useState(true);

    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const items = Array.from(el.children) as HTMLElement[];
        setCount(items.length);
        setScrollable(el.scrollWidth - el.clientWidth > 8);
        setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
        let best = 0;
        let bestDist = Infinity;
        items.forEach((item, i) => {
            const dist = Math.abs(item.offsetLeft - el.scrollLeft - el.offsetLeft - 16);
            if (dist < bestDist) {
                bestDist = dist;
                best = i;
            }
        });
        setIndex(best);
    }, []);

    useEffect(() => {
        update();
        const el = ref.current;
        el?.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            el?.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [update]);

    const showHints = scrollable && count > 1;

    return (
        <div className="relative">
            <Tag ref={ref} className={className}>
                {children}
            </Tag>
            {showHints && (
                <div className={hideFrom}>
                    {!atEnd && (
                        <>
                            <div
                                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-onlan-white to-transparent"
                                style={{ bottom: '1.5rem' }}
                                aria-hidden
                            />
                        </>
                    )}
                    <div className="mt-1 flex justify-center gap-1.5" aria-hidden>
                        {Array.from({ length: count }).map((_, i) => (
                            <span
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-onlan-blue' : 'w-1.5 bg-onlan-black/20'}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
