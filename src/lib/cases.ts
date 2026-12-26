import type { ServiceCase, ServiceContent } from '@/types/Service.interface';

export type CaseEntry = {
    /** Anchor id on /cases, e.g. `air-1`. Service pages link to it. */
    id: string;
    service: ServiceContent;
    item: ServiceCase;
};

/** Every real case from every service page, in service order. */
export function collectCases(services: ServiceContent[]): CaseEntry[] {
    return services.flatMap((service) =>
        (service.cases ?? []).map((item, index) => ({
            id: `${service.slug}-${index + 1}`,
            service,
            item,
        })),
    );
}

/** First sentence of a text, for card teasers. */
export function firstSentence(text: string): string {
    const match = text.match(/^.*?[.!?](?=\s|$)/s);
    return (match ? match[0] : text).trim();
}

/** One-line outcome for a card: the result if there is one, otherwise the start of the solution. */
export function caseSummary(item: ServiceCase): string {
    return item.teaser ?? firstSentence(item.result ?? item.solution);
}

/** SEO title for a case: first sentence, cut on a word boundary (no ellipsis). */
export function seoTitlePart(title: string, max: number): string {
    const first = title.split(/(?<=[.!?])\s/)[0]!.replace(/[.!?]+$/, '');
    const base = first.length >= 25 ? first : title;
    if (base.length <= max) return base;
    const cut = base.slice(0, max + 1);
    let out = cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '');
    // Don't leave a dangling preposition / auxiliary word at the end.
    const dangling = /\s(?:\S{1,3}|став|через|допомогла|коли|how|when|that|from|via|and|the|an|did|was|became|helped|optimised|delivered)$/i;
    while (dangling.test(out) && out.length > 20) out = out.replace(dangling, '').replace(/[\s,;:—–-]+$/, '');
    return out;
}

export function truncate(text: string, max: number): string {
    return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

/** Splits a text into sentences (kept verbatim), for step lists. */
export function sentences(text: string): string[] {
    return text
        .split(/(?<=[.!?])\s+(?=[А-ЯІЇЄҐA-Z«“"])/u)
        .map((part) => part.trim())
        .filter(Boolean);
}
