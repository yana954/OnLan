import type { Lang } from '@/lib/i18n';

const LOCALE: Record<Lang, string> = { uk: 'uk-UA', en: 'en-GB' };

export function formatDate(iso: string, lang: Lang): string {
    return new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(iso),
    );
}

/** Rough reading time, ~180 words per minute. */
export function readingMinutes(parts: string[]): number {
    const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 180));
}
