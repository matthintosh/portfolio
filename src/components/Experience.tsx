import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'

const experienceIds = [
    'relief',
    'kanda',
    'intly',
    'workadventure',
    'taketurns',
    'supgalileeTeaching',
    'tibco',
    'pwc',
    'micropole',
    'education',
] as const

export function Experience() {
    const { t } = useTranslation()

    return (
        <section
            id="parcours"
            className="scroll-mt-16 bg-canvas-muted py-20 dark:bg-canvas-dark-muted md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink-secondary dark:text-ink-dark-secondary">
                        {t('experience.eyebrow')}
                    </p>
                    <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tightest md:text-5xl">
                        {t('experience.title')}
                    </h2>
                </FadeIn>

                <div className="mt-12">
                    {experienceIds.map((id, index) => {
                        const roleNote = t(`experience.items.${id}.roleNote`, {
                            defaultValue: '',
                        })

                        return (
                            <FadeIn
                                key={id}
                                delay={Math.min(index * 0.03, 0.18)}
                            >
                                <article className="grid gap-3 border-t border-black/10 py-8 md:grid-cols-[11rem_1fr] md:gap-10 dark:border-white/10">
                                    <p className="text-[13px] text-ink-secondary dark:text-ink-dark-secondary">
                                        {t(`experience.items.${id}.period`)}
                                    </p>
                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight">
                                            {t(
                                                `experience.items.${id}.company`
                                            )}
                                        </h3>
                                        <p className="mt-1 text-[15px] text-ink-secondary dark:text-ink-dark-secondary">
                                            {t(`experience.items.${id}.role`)}
                                            {roleNote ? ` · ${roleNote}` : ''}
                                            {' · '}
                                            {t(
                                                `experience.items.${id}.location`
                                            )}
                                        </p>
                                        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink dark:text-ink-dark">
                                            {t(
                                                `experience.items.${id}.summary`
                                            )}
                                        </p>
                                    </div>
                                </article>
                            </FadeIn>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
