'use client';

import { useState } from 'react';
import CaseCard from '@/components/elements/CaseCard';
import type { CaseEntry } from '@/lib/cases';

type Props = {
    entries: CaseEntry[];
    allLabel: string;
    readLabel: string;
    showMoreLabel?: string;
};

const MOBILE_LIMIT = 6;

/** Filter chips by service + card grid. All cards are in the server HTML; filtering is progressive. */
export default function CasesGrid({ entries, allLabel, readLabel, showMoreLabel = 'Показати ще' }: Props) {
    const [active, setActive] = useState<string>('all');
    const [expanded, setExpanded] = useState(false);
    const services = Array.from(new Map(entries.map((entry) => [entry.service.slug, entry.service])).values());
    const visible = active === 'all' ? entries : entries.filter((entry) => entry.service.slug === active);

    const chip = (selected: boolean) =>
        `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors md:text-base ${
            selected
                ? 'border-onlan-blue bg-onlan-blue text-onlan-white'
                : 'border-onlan-blue/25 bg-onlan-white text-onlan-blue hover:bg-onlan-lavender'
        }`;

    return (
        <>
            <div className="-mx-4 mt-8 flex gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={allLabel}>
                <button type="button" className={chip(active === 'all')} aria-pressed={active === 'all'} onClick={() => { setActive('all'); setExpanded(false); }}>
                    {allLabel}
                </button>
                {services.map((service) => (
                    <button
                        key={service.slug}
                        type="button"
                        className={chip(active === service.slug)}
                        aria-pressed={active === service.slug}
                        onClick={() => { setActive(service.slug); setExpanded(false); }}
                    >
                        {service.tagLabel}
                    </button>
                ))}
            </div>

            <ul className="mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {visible.map((entry, index) => (
                    <li key={entry.id} className={`h-full ${!expanded && index >= MOBILE_LIMIT ? 'hidden md:block' : ''}`}>
                        <CaseCard entry={entry} readLabel={readLabel} />
                    </li>
                ))}
            </ul>
            {!expanded && visible.length > MOBILE_LIMIT ? (
                <button type="button" className="btn btn-outline mt-6 w-full md:hidden" onClick={() => setExpanded(true)}>
                    {showMoreLabel}
                </button>
            ) : null}
        </>
    );
}
