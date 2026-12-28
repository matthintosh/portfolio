import { useTranslation } from 'react-i18next'
import { RELIEF_URL } from '../lib/constants'
import { FadeIn } from './FadeIn'

export function Highlights() {
    const { t } = useTranslation()
    const reliefPoints = t('highlights.items.relief.points', {
        returnObjects: true,
    }) as string[]

    return (
        <section
            id="realisations"
            className="scroll-mt-16 bg-canvas-muted py-20 dark:bg-canvas-dark-muted md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink-secondary dark:text-ink-dark-secondary">
                        {t('highlights.eyebrow')}
                    </p>
                    <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tightest md:text-5xl">
                        {t('highlights.title')}
                    </h2>
                </FadeIn>

                <div className="mt-12 grid gap-4">
                    <FadeIn>
                        <article className="rounded-[28px] border border-black/5 bg-white p-7 md:p-10 dark:border-white/10 dark:bg-black">
                            <HighlightMeta
                                company={t('highlights.items.relief.company')}
                                role={t('highlights.items.relief.role')}
                                roleNote={t('highlights.items.relief.roleNote')}
                                period={t('highlights.items.relief.period')}
                                location={t('highlights.items.relief.location')}
                            />
                            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                                {t('highlights.items.relief.summary')}
                            </p>
                            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink dark:text-ink-dark">
                                {reliefPoints.map((point) => (
                                    <li key={point} className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent dark:bg-accent-dark" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={RELIEF_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 inline-flex text-[15px] font-medium text-accent hover:underline dark:text-accent-dark"
                            >
                                {t('highlights.items.relief.link')}
                            </a>
                        </article>
                    </FadeIn>

                    <div className="grid gap-4 md:grid-cols-2">
                        <FadeIn delay={0.05}>
                            <HighlightCard
                                company={t(
                                    'highlights.items.taketurns.company'
                                )}
                                role={t('highlights.items.taketurns.role')}
                                period={t('highlights.items.taketurns.period')}
                                location={t(
                                    'highlights.items.taketurns.location'
                                )}
                                summary={t(
                                    'highlights.items.taketurns.summary'
                                )}
                            />
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <HighlightCard
                                company={t('highlights.items.kanda.company')}
                                role={t('highlights.items.kanda.role')}
                                period={t('highlights.items.kanda.period')}
                                location={t('highlights.items.kanda.location')}
                                summary={t('highlights.items.kanda.summary')}
                            />
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    )
}

function HighlightMeta({
    company,
    role,
    roleNote,
    period,
    location,
}: {
    company: string
    role: string
    roleNote?: string
    period: string
    location: string
}) {
    return (
        <div>
            <p className="text-[13px] text-ink-secondary dark:text-ink-dark-secondary">
                {period} · {location}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                {company}
            </h3>
            <p className="mt-1 text-[15px] text-ink-secondary dark:text-ink-dark-secondary">
                {role}
                {roleNote ? ` · ${roleNote}` : ''}
            </p>
        </div>
    )
}

function HighlightCard({
    company,
    role,
    period,
    location,
    summary,
}: {
    company: string
    role: string
    period: string
    location: string
    summary: string
}) {
    return (
        <article className="h-full rounded-[28px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-black">
            <HighlightMeta
                company={company}
                role={role}
                period={period}
                location={location}
            />
            <p className="mt-5 text-[15px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                {summary}
            </p>
        </article>
    )
}
