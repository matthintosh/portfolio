import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'
import { SectionHeader } from './SectionHeader'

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
            className="scroll-mt-16 border-t border-line py-20 dark:border-line-dark md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <SectionHeader
                        index="04"
                        eyebrow={t('experience.eyebrow')}
                        title={t('experience.title')}
                    />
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
                                <article className="grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10 dark:border-line-dark">
                                    <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-secondary dark:text-ink-dark-secondary">
                                        {t(`experience.items.${id}.period`)}
                                    </p>
                                    <div>
                                        <h3 className="font-serif text-2xl text-ink dark:text-ink-dark">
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
