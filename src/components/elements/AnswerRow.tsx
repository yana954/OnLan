'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

type Props = {
    heading: string;
    defaultOpen?: boolean;
    children: ReactNode;
};

/** Answer row: accordion on phones (text stays in the DOM), static two-column row from md. */
export function AnswerRow({ heading, defaultOpen = false, children }: Props) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <li className="border-t border-onlan-black/10 py-4 md:py-8 lg:py-10">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
                <h3 className="text-balance text-lg font-semibold leading-snug text-onlan-black md:text-xl lg:text-2xl">
                    <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpen((value) => !value)}
                        className="flex w-full items-start justify-between gap-4 text-left md:pointer-events-none md:cursor-default"
                    >
                        <span>{heading}</span>
                        <span
                            aria-hidden
                            className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-onlan-black/20 text-onlan-blue transition-transform duration-200 md:hidden ${open ? 'rotate-45 border-onlan-lime bg-onlan-lime' : ''}`}
                        >
                            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </span>
                    </button>
                </h3>
                <div className={`max-w-3xl ${open ? '' : 'hidden'} md:block`}>{children}</div>
            </div>
        </li>
    );
}
