import { CONTACT_EMAIL } from './constants'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type ContactFields = {
    name: string
    email: string
    message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

export function validateContact(
    fields: ContactFields,
    messages: {
        nameRequired: string
        emailRequired: string
        emailInvalid: string
        messageRequired: string
        messageShort: string
    }
): ContactErrors {
    const errors: ContactErrors = {}
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()

    if (!name) {
        errors.name = messages.nameRequired
    }

    if (!email) {
        errors.email = messages.emailRequired
    } else if (!EMAIL_PATTERN.test(email)) {
        errors.email = messages.emailInvalid
    }

    if (!message) {
        errors.message = messages.messageRequired
    } else if (message.length < 12) {
        errors.message = messages.messageShort
    }

    return errors
}

export function buildMailtoUrl(
    fields: ContactFields,
    subjectPrefix: string
): string {
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()
    const subject = `${subjectPrefix} — ${name}`
    const body = [`${name}`, email, '', message].join('\n')

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
