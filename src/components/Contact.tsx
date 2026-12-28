import { FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CONTACT_EMAIL } from '../lib/constants'
import {
    buildMailtoUrl,
    ContactErrors,
    ContactFields,
    validateContact,
} from '../lib/contact'
import { FadeIn } from './FadeIn'
import { SectionHeader } from './SectionHeader'

const emptyFields: ContactFields = {
    name: '',
    email: '',
    message: '',
}

export function Contact() {
    const { t } = useTranslation()
    const [fields, setFields] = useState<ContactFields>(emptyFields)
    const [errors, setErrors] = useState<ContactErrors>({})
    const [submitted, setSubmitted] = useState(false)
    const [copied, setCopied] = useState(false)

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const nextErrors = validateContact(fields, {
            nameRequired: t('contact.errors.nameRequired'),
            emailRequired: t('contact.errors.emailRequired'),
            emailInvalid: t('contact.errors.emailInvalid'),
            messageRequired: t('contact.errors.messageRequired'),
            messageShort: t('contact.errors.messageShort'),
        })
        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            setSubmitted(false)
            return
        }

        window.location.href = buildMailtoUrl(
            fields,
            t('contact.mailtoSubject')
        )
        setSubmitted(true)
    }

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    return (
        <section
            id="contact"
            className="scroll-mt-16 border-t border-line bg-canvas-muted py-20 dark:border-line-dark dark:bg-canvas-dark-muted md:py-28"
        >
            <div className="mx-auto grid max-w-content gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
                <FadeIn>
                    <SectionHeader
                        index="05"
                        eyebrow={t('contact.eyebrow')}
                        title={t('contact.title')}
                        lead={t('contact.lead')}
                    />
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="mt-6 inline-flex font-mono text-[14px] text-accent underline decoration-line underline-offset-4 hover:text-accent-hover dark:text-accent-dark dark:decoration-line-dark dark:hover:text-accent-dark-hover"
                    >
                        {CONTACT_EMAIL}
                    </a>
                    <div className="mt-4">
                        <button
                            type="button"
                            onClick={() => {
                                void copyEmail()
                            }}
                            className="rounded-md border border-line px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-canvas dark:border-line-dark dark:text-ink-dark dark:hover:bg-canvas-dark"
                        >
                            {copied ? t('contact.copied') : t('contact.copy')}
                        </button>
                    </div>
                </FadeIn>

                <FadeIn delay={0.05}>
                    <form
                        onSubmit={onSubmit}
                        noValidate
                        className="rounded-xl border border-line bg-canvas p-6 md:p-8 dark:border-line-dark dark:bg-canvas-dark"
                    >
                        <Field
                            id="name"
                            label={t('contact.name')}
                            value={fields.name}
                            error={errors.name}
                            autoComplete="name"
                            onChange={(value) =>
                                setFields((current) => ({
                                    ...current,
                                    name: value,
                                }))
                            }
                        />
                        <Field
                            id="email"
                            label={t('contact.email')}
                            type="email"
                            value={fields.email}
                            error={errors.email}
                            autoComplete="email"
                            onChange={(value) =>
                                setFields((current) => ({
                                    ...current,
                                    email: value,
                                }))
                            }
                        />
                        <Field
                            id="message"
                            label={t('contact.message')}
                            value={fields.message}
                            error={errors.message}
                            multiline
                            onChange={(value) =>
                                setFields((current) => ({
                                    ...current,
                                    message: value,
                                }))
                            }
                        />
                        <button
                            type="submit"
                            className="mt-2 inline-flex rounded-md bg-accent px-5 py-2.5 text-[15px] font-medium text-canvas transition-colors hover:bg-accent-hover dark:bg-accent-dark dark:text-canvas-dark dark:hover:bg-accent-dark-hover"
                        >
                            {t('contact.submit')}
                        </button>
                        {submitted ? (
                            <p
                                className="mt-4 text-[14px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary"
                                role="status"
                            >
                                {t('contact.confirmation')}
                            </p>
                        ) : null}
                    </form>
                </FadeIn>
            </div>
        </section>
    )
}

function Field({
    id,
    label,
    value,
    error,
    onChange,
    type = 'text',
    autoComplete,
    multiline = false,
}: {
    id: string
    label: string
    value: string
    error?: string
    onChange: (value: string) => void
    type?: string
    autoComplete?: string
    multiline?: boolean
}) {
    const sharedClassName =
        'mt-2 w-full rounded-md border border-line bg-canvas px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-secondary focus:border-accent dark:border-line-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-accent-dark'

    return (
        <div className="mb-4">
            <label
                htmlFor={id}
                className="text-[13px] font-medium text-ink dark:text-ink-dark"
            >
                {label}
            </label>
            {multiline ? (
                <textarea
                    id={id}
                    name={id}
                    rows={5}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={`${sharedClassName} resize-y`}
                />
            ) : (
                <input
                    id={id}
                    name={id}
                    type={type}
                    value={value}
                    autoComplete={autoComplete}
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={sharedClassName}
                />
            )}
            {error ? (
                <p
                    id={`${id}-error`}
                    className="mt-2 text-[13px] text-red-600 dark:text-red-400"
                    role="alert"
                >
                    {error}
                </p>
            ) : null}
        </div>
    )
}
