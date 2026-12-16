'use client';

import { useCallback, useState } from 'react';
import { CONTACTS_PRIMARY } from '@/content/contacts';

export type LeadStatus = 'idle' | 'sending' | 'success' | 'error' | 'invalid' | 'consent';

export type LeadPayload = {
    source: string;
    lang: string;
    name?: string;
    phone?: string;
    email?: string;
    company?: string;
    message?: string;
    route?: string;
    weight?: string;
    /** Honeypot: hidden field that real users never fill. */
    website?: string;
    file?: File | null;
};

const FORM_URL = process.env.NEXT_PUBLIC_CONTACT_FORM_URL ?? '/api/lead.php';
const FORM_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || CONTACTS_PRIMARY.email;

const PHONE_RE = /^[+()\d\s-]{7,}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Basic validation: a name plus a way to reach the person (phone or email). */
export function isLeadValid(p: LeadPayload): boolean {
    const hasName = !!p.name?.trim();
    const phoneOk = !!p.phone && PHONE_RE.test(p.phone.trim());
    const emailOk = !!p.email && EMAIL_RE.test(p.email.trim());
    return hasName && (phoneOk || emailOk) && (!p.phone || phoneOk) && (!p.email || emailOk);
}

function openMailFallback(p: LeadPayload) {
    const en = p.lang === 'en';
    const labels: Record<string, string> = en
        ? { name: 'Name', phone: 'Phone', email: 'Email', company: 'Company', route: 'Route', weight: 'Weight / m³', message: 'Message', source: 'Form' }
        : { name: 'Ім’я', phone: 'Телефон', email: 'Email', company: 'Компанія', route: 'Маршрут', weight: 'Вага / м³', message: 'Повідомлення', source: 'Форма' };
    const body = (['name', 'phone', 'email', 'company', 'route', 'weight', 'message', 'source'] as const)
        .filter((k) => p[k])
        .map((k) => `${labels[k]}: ${p[k]}`)
        .join('\n');
    const subject = en ? 'Request from the OnLan website' : 'Заявка з сайту OnLan';
    window.location.href = `mailto:${FORM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Shared submit logic for every lead form.
 * POSTs multipart form data to /api/lead.php (override with NEXT_PUBLIC_CONTACT_FORM_URL); if that is set to an empty string it opens
 * a pre-filled e-mail to NEXT_PUBLIC_CONTACT_EMAIL (or the main contact address).
 */
export function useLeadSubmit() {
    const [status, setStatus] = useState<LeadStatus>('idle');

    const submit = useCallback(async (payload: LeadPayload): Promise<boolean> => {
        if (!isLeadValid(payload)) {
            setStatus('invalid');
            return false;
        }
        if (!FORM_URL) {
            openMailFallback(payload);
            setStatus('success');
            return true;
        }
        setStatus('sending');
        try {
            const data = new FormData();
            (Object.keys(payload) as (keyof LeadPayload)[]).forEach((k) => {
                const v = payload[k];
                if (k === 'file') {
                    if (v instanceof File) data.append('attachment', v);
                } else if (typeof v === 'string' && v) {
                    data.append(k, v);
                }
            });
            const res = await fetch(FORM_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
            if (!res.ok) throw new Error(String(res.status));
            setStatus('success');
            return true;
        } catch {
            setStatus('error');
            return false;
        }
    }, []);

    const reset = useCallback(() => setStatus('idle'), []);
    return { status, submit, reset };
}
