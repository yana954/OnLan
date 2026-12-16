'use client';

import { type FormEvent, useCallback, useState } from 'react';
import Image from 'next/image';
import LinesSvg from '@icons/Lines.svg';
import { Elements } from '@elements/index.ts';
import Title from '@/components/elements/Title';
import { useLang, useT } from '@/components/app/LangProvider';
import { FormNotice } from '@/components/elements/FormNotice';
import { useLeadSubmit } from '@/lib/leadForm';

export function ContactUsSection() {
    const lang = useLang();
    const t = useT();
    const googleHl = lang === 'en' ? '?hl=en' : '';
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [accepted, setAccepted] = useState(false);
    const { status, submit, reset } = useLeadSubmit();
    const [consentMissing, setConsentMissing] = useState(false);

    const onSubmit = useCallback(
        async (e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            if (!accepted) {
                setConsentMissing(true);
                return;
            }
            setConsentMissing(false);
            const trap = String(new FormData(e.currentTarget).get('website') ?? '');
            const ok = await submit({ source: 'home-contact', lang, name, phone, website: trap });
            if (ok) {
                setName('');
                setPhone('');
                setAccepted(false);
            }
        },
        [accepted, lang, name, phone, submit],
    );

    return (
        <section
            id="contact"
            className="w-full py-10 md:py-14"
            aria-labelledby="contact-us-section-heading"
        >
            <div className="container mx-auto flex flex-col items-start px-4">
                <div className="flex items-center justify-start gap-2">
                    <div className="size-2 shrink-0 rounded-full bg-onlan-lime" />
                    <div className="rounded-full border border-onlan-black px-4 py-2">
                        <p className="text-left text-sm font-semibold uppercase tracking-[0.14em] text-onlan-black">
                            {t('Контакти', 'Contacts')}
                        </p>
                    </div>
                </div>

                <div className="relative isolate mt-6 flex min-h-0 w-full flex-col items-start justify-center overflow-hidden rounded-2xl bg-onlan-blue py-8 md:mt-8 md:min-h-[480px] lg:min-h-[720px]">
                    {/* z-0: натуральні розміри з Lines.svg (1128×798); обрізання overflow-hidden */}
                    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
                        <div className="absolute top-1/2 right-[-20%] -translate-y-1/2 sm:right-[-8%] md:right-[-6%] lg:right-[-15%]">
                            <Image
                                src={LinesSvg}
                                alt=""
                                width={1128}
                                height={798}
                                className="block h-[798px] w-[1128px] max-w-none shrink-0"
                                sizes="1128px"
                            />
                        </div>
                    </div>

                    <div className="relative z-10 w-full max-w-[624px] p-6 md:p-8 lg:p-10 xl:p-12">
                        <Title
                            id="contact-us-section-heading"
                            title={t('Довірте нам свою логістику', 'Trust us with your logistics')}
                            type="h2"
                            className="text-onlan-white text-[clamp(1.75rem,6vw,3.75rem)] leading-tight"
                        />
                        <p className="mt-3 text-base font-medium text-onlan-lavender md:text-lg">
                            {t('І отримаєте сервіс, на який можна покластися.', 'And get a service you can rely on.')}
                        </p>

                        <form className="mt-8 flex w-full flex-col gap-5" onSubmit={onSubmit} noValidate>
                            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                            <Elements.Input
                                id="contact-section-name"
                                name="name"
                                type="text"
                                label={t('Ім’я', 'Name')}
                                labelClassName="!text-onlan-white"
                                placeholder={t('Наприклад, Олена', 'e.g. Olena')}
                                value={name}
                                onChange={(e) => { setName(e.target.value); reset(); }}
                                inputWrapClassName="flex !h-[61px] min-h-[61px] items-center bg-onlan-white border-onlan-white"
                                inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                className="w-full"
                            />
                            <Elements.Input
                                id="contact-section-phone"
                                name="phone"
                                type="tel"
                                label={t('Телефон', 'Phone')}
                                labelClassName="!text-onlan-white"
                                placeholder={t('+380 __ ___ __ __', '+380 __ ___ __ __')}
                                value={phone}
                                onChange={(e) => { setPhone(e.target.value); reset(); }}
                                inputWrapClassName="flex !h-[61px] min-h-[61px] items-center bg-onlan-white border-onlan-white"
                                inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                className="w-full"
                            />

                            <p className="text-xs leading-relaxed text-onlan-white/75 md:text-sm">
                                {t('Цей сайт захищено reCAPTCHA. Діють', 'This site is protected by reCAPTCHA and the Google')}{' '}
                                <a
                                    href={`https://policies.google.com/privacy${googleHl}`}
                                    className="underline underline-offset-2 hover:text-onlan-white"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t('Політика конфіденційності', 'Privacy Policy')}
                                </a>{' '}
                                {t('та', 'and')}{' '}
                                <a
                                    href={`https://policies.google.com/terms${googleHl}`}
                                    className="underline underline-offset-2 hover:text-onlan-white"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t('Умови використання', 'Terms of Service')}
                                </a>{' '}
                                {t('Google.', 'apply.')}
                            </p>

                            <label className="flex cursor-pointer items-center gap-3 text-sm text-onlan-white md:text-base">
                                <span className="relative inline-flex size-5 shrink-0 items-center justify-center">
                                    <input
                                        type="checkbox"
                                        className="peer absolute inset-0 z-10 size-5 cursor-pointer opacity-0 focus:outline-none"
                                        checked={accepted}
                                        onChange={(e) => setAccepted(e.target.checked)}
                                    />
                                    <span
                                        aria-hidden
                                        className={`pointer-events-none flex size-5 items-center justify-center rounded border-2 bg-onlan-white transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-onlan-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-onlan-blue ${
                                            accepted ? 'border-onlan-lime' : 'border-onlan-white'
                                        }`}
                                    >
                                        {accepted && (
                                            <svg
                                                className="text-onlan-blue"
                                                width="12"
                                                height="10"
                                                viewBox="0 0 12 10"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M1 5.2L4.2 8.4L11 1"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </span>
                                </span>
                                {/*
                                  * «Умови та положення» is plain text until the
                                  * legal page actually exists — linking to a
                                  * missing /terms produced a 404 for users and
                                  * crawlers alike. Turn it back into a <Link>
                                  * once the page is published.
                                  */}
                                <span className="leading-snug">
                                    {t('Я приймаю', 'I accept the')}{' '}
                                    <span className="font-semibold">{t('Умови та положення', 'Terms and Conditions')}</span>
                                </span>
                            </label>

                            <Elements.Button
                                type="submit"
                                variant="accent"
                                size="md"
                                disabled={status === 'sending'}
                                className="mt-2 h-12 w-full justify-center font-semibold disabled:opacity-50 sm:w-auto sm:min-w-[240px] lg:h-14"
                            >
                                {t('зв\'яжіться зі мною', 'contact me')}
                            </Elements.Button>
                            <FormNotice status={consentMissing ? 'consent' : status} />
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
