'use client';

import { type ChangeEvent, type FormEvent, useCallback, useState } from 'react';
import Image from 'next/image';
import LinesSvg from '@icons/Lines.svg';
import { Elements } from '@elements/index.ts';
import Title from '@/components/elements/Title';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/components/app/LangProvider';
import { FormNotice } from '@/components/elements/FormNotice';
import { useLeadSubmit } from '@/lib/leadForm';

const INPUT_WRAP_CLASS =
    'flex !h-[61px] min-h-[61px] items-center bg-onlan-white border-onlan-white';

const TEXTAREA_WRAP_CLASS = 'border-onlan-white bg-onlan-white';

export function ContactsQuoteFormSection() {
    const c = useContent();
    const lang = useLang();
    const { status, submit, reset } = useLeadSubmit();
    const [file, setFile] = useState<File | null>(null);
    const headingId = 'contacts-quote-form-heading';

    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [fileName, setFileName] = useState('');

    const onSubmit = useCallback(
        async (e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const trap = String(new FormData(e.currentTarget).get('website') ?? '');
            const ok = await submit({ source: 'contacts-quote', lang, name, company, email, phone, message, file, website: trap });
            if (ok) {
                setName('');
                setCompany('');
                setEmail('');
                setPhone('');
                setMessage('');
                setFile(null);
                setFileName('');
            }
        },
        [lang, name, company, email, phone, message, file, submit],
    );

    const onFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0] ?? null;
        setFile(f);
        setFileName(f?.name ?? '');
        reset();
    }, [reset]);

    return (
        <section id="contact-form" className="w-full scroll-mt-28 pb-10 md:pb-14" aria-labelledby={headingId}>
            <div className="container mx-auto flex flex-col items-start">
                <div className="relative isolate flex min-h-0 w-full flex-col items-start justify-center overflow-hidden rounded-2xl bg-onlan-blue py-8 md:min-h-[480px] lg:min-h-[720px]">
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

                    <div className="relative z-10 w-full max-w-[900px] p-6 md:p-8 lg:p-10 xl:p-12">
                        <Title
                            id={headingId}
                            title={c.contactsQuoteForm.title}
                            type="h2"
                            className="w-full text-onlan-white text-[clamp(1.75rem,6vw,3.75rem)] leading-tight"
                        />

                        <form className="mt-7 flex w-full max-w-[624px] flex-col gap-4" onSubmit={onSubmit} noValidate>
                            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <Elements.Input
                                    id="contacts-quote-name"
                                    name="name"
                                    type="text"
                                    label={c.contactsQuoteForm.fields.name}
                                    placeholder={c.contactsQuoteForm.placeholders.name}
                                    labelClassName="!text-onlan-white"
                                    required
                                    value={name}
                                    onChange={(e) => { setName(e.target.value); reset(); }}
                                    inputWrapClassName={INPUT_WRAP_CLASS}
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                    className="w-full"
                                />
                                <Elements.Input
                                    id="contacts-quote-company"
                                    name="company"
                                    type="text"
                                    label={c.contactsQuoteForm.fields.company}
                                    placeholder={c.contactsQuoteForm.placeholders.company}
                                    labelClassName="!text-onlan-white"
                                    value={company}
                                    onChange={(e) => { setCompany(e.target.value); reset(); }}
                                    inputWrapClassName={INPUT_WRAP_CLASS}
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                    className="w-full"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <Elements.Input
                                    id="contacts-quote-email"
                                    name="email"
                                    type="email"
                                    label={c.contactsQuoteForm.fields.email}
                                    placeholder={c.contactsQuoteForm.placeholders.email}
                                    labelClassName="!text-onlan-white"
                                    required
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); reset(); }}
                                    inputWrapClassName={INPUT_WRAP_CLASS}
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                    className="w-full"
                                />
                                <Elements.Input
                                    id="contacts-quote-phone"
                                    name="phone"
                                    type="tel"
                                    label={c.contactsQuoteForm.fields.phone}
                                    placeholder={c.contactsQuoteForm.placeholders.phone}
                                    labelClassName="!text-onlan-white"
                                    required
                                    value={phone}
                                    onChange={(e) => { setPhone(e.target.value); reset(); }}
                                    inputWrapClassName={INPUT_WRAP_CLASS}
                                    inputClassName="w-full !h-full min-h-0 py-0 leading-none"
                                    className="w-full"
                                />
                            </div>

                            <Elements.Textarea
                                id="contacts-quote-message"
                                name="message"
                                label={c.contactsQuoteForm.fields.message}
                                placeholder={c.contactsQuoteForm.placeholders.message}
                                labelClassName="!text-onlan-white"
                                rows={5}
                                value={message}
                                onChange={(e) => { setMessage(e.target.value); reset(); }}
                                textareaWrapClassName={TEXTAREA_WRAP_CLASS}
                                textareaClassName="min-h-[140px] resize-y"
                                className="w-full"
                            />

                            <div className="flex flex-col gap-2">
                                <label className="relative inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-dashed border-onlan-white/60 px-4 py-2.5 text-sm font-medium text-onlan-white transition-colors hover:border-onlan-lime hover:text-onlan-lime">
                                    <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" /></svg>
                                    {c.contactsQuoteForm.fields.file}
                                    <input
                                        type="file"
                                        name="attachment"
                                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                        onChange={onFileChange}
                                    />
                                </label>
                                {fileName && (
                                    <span className="max-w-full truncate text-sm text-onlan-white/75">
                                        {fileName}
                                    </span>
                                )}
                            </div>

                            <Elements.Button
                                type="submit"
                                variant="accent"
                                size="md"
                                disabled={status === 'sending'}
                                className="mt-2 h-12 w-full justify-center text-base font-semibold no-underline disabled:opacity-50 sm:w-auto sm:min-w-[240px] lg:h-14"
                            >
                                {c.contactsQuoteForm.submit}
                            </Elements.Button>
                            <FormNotice status={status} />
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
