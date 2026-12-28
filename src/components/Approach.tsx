import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'
import { SectionHeader } from './SectionHeader'

const pillars = ['leadership', 'ai', 'architecture'] as const

export function Approach() {
    const { t } = useTranslation()

    return (
        <section
            id="approche"
            className="scroll-mt-16 border-t border-line bg-canvas-muted py-20 dark:border-line-dark dark:bg-canvas-dark-muted md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <SectionHeader
                        index="03"
                        eyebrow={t('approach.eyebrow')}
                        title={t('approach.title')}
                    />
                </FadeIn>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {pillars.map((pillar, index) => (
                        <FadeIn key={pillar} delay={index * 0.05}>
                            <article className="h-full rounded-xl border border-line bg-canvas p-7 transition-colors duration-300 hover:border-ink/20 dark:border-line-dark dark:bg-canvas-dark dark:hover:border-ink-dark/25">
                                <p className="text-[13px] font-medium text-ink-secondary dark:text-ink-dark-secondary">
                                    0{index + 1}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink dark:text-ink-dark">
                                    {t(`approach.items.${pillar}.title`)}
                                </h3>
                                <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                                    {t(`approach.items.${pillar}.body`)}
                                </p>
                            </article>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
