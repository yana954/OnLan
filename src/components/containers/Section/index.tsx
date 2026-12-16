'use client';

import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import type { CSSProperties, ReactNode } from 'react';

export interface SectionInterface {
    el: ReactNode;
    bg?: string;
    bt?: string;
    s?: boolean; // sticky
    ah?: boolean; // auto height
    usePaddings?: boolean;
}

export default function Section({ el, bg, bt, s, ah, usePaddings }: SectionInterface) {
    const isSticky: CSSProperties = s
        ? { position: 'sticky', left: 0, top: 0 }
        : {};

    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const node = ref.current;
        if (!node || s) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        // Already on screen at load (hero, anchor jump): leave as is.
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) return;

        node.classList.add('reveal-pending');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    node.classList.add('reveal-in');
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: '0px 0px -8% 0px' },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [s]);

    return (
        <section
            ref={ref}
            className={clsx(
                'relative w-full overflow-x-clip',
                ah === false ? 'h-screen' : 'h-auto', // По умолчанию h-auto вместо h-screen
                usePaddings && 'py-10'
            )}
            style={{
                background: bg,
                ...isSticky,
                borderTop: bt,
            }}
        >
            {el}
        </section>
    );
}
