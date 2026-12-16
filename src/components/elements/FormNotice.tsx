'use client';

import type { LeadStatus } from '@/lib/leadForm';
import { useT } from '@/components/app/LangProvider';

export function FormNotice({ status, tone = 'light' }: { status: LeadStatus; tone?: 'light' | 'dark' }) {
    const t = useT();
    if (status === 'idle' || status === 'sending') return null;
    const text =
        status === 'success'
            ? t('Дякуємо! Заявку отримано, ми зв’яжемося з вами.', 'Thank you! We have received your request and will get back to you.')
            : status === 'consent'
              ? t('Підтвердіть, що погоджуєтесь з умовами.', 'Please confirm that you accept the terms.')
              : status === 'invalid'
              ? t('Вкажіть ім’я та коректний телефон або email.', 'Please enter your name and a valid phone or email.')
              : t('Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам.', 'Could not send. Please try again or call us.');
    const color = status === 'success' ? 'text-onlan-lime' : tone === 'light' ? 'text-white' : 'text-red-600';
    return (
        <p role="status" aria-live="polite" className={`text-sm font-semibold ${color}`}>
            {text}
        </p>
    );
}
