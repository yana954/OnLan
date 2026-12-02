'use client';

import { useState } from 'react';
import CaseCard from '@/components/elements/CaseCard';
import type { CaseEntry } from '@/lib/cases';

type Props = {
    entries: CaseEntry[];
    allLabel: string;
    readLabel: string;
};

/** Filter chips by service + card grid. All cards are in the server HTML; filtering is progressive. */
export default function CasesGrid({ entries, allLabel, readLabel }: Props) {
    const [active, setActive] = useState<string>('all');
    const services = Array.from(new Map(entries.map((entry) => [entry.service.slug, entry.service])).values());
    const visible = active === 'all' ? entries : entries.filter((entry) => entry.service.slug === active);

    const chip = (selected: boolean) =>
        `rounded-full border px-4 py-2 text-sm font-semibold transition-colors md:text-base ${
            selected
                ? 'border-onlan-blue bg-onlan-blue text-onlan-white'
                : 'border-onlan-blue/25 bg-onlan-white text-onlan-blue hover:bg-onlan-lavender'
        }`;

    return (
        <>
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={allLabel}>
                <button type="button" className={chip(active === 'all')} aria-pressed={active === 'all'} onClick={() => setActive('all')}>
                    {allLabel}
                </button>
                {services.map((service) => (
                    <button
                        key={service.slug}
                        type="button"
                        className={chip(active === service.slug)}
                        aria-pressed={active === service.slug}
                        onClick={() => setActive(service.slug)}
                    >
                        {service.tagLabel}
                    </button>
                ))}
            </div>

            <ul className="mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {visible.map((entry) => (
                    <li key={entry.id} className="h-full">
                        <CaseCard entry={entry} readLabel={readLabel} />
                    </li>
                ))}
            </ul>
        </>
    );
}
