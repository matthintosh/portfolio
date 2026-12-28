import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'

const pillars = ['leadership', 'ai', 'architecture'] as const

export function Approach() {
    const { t } = useTranslation()

    return (
        <section
            id="approche"
            className="scroll-mt-16 bg-canvas-muted py-20 dark:bg-canvas-dark-muted md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink-secondary dark:text-ink-dark-secondary">
                        {t('approach.eyebrow')}
                    </p>
                    <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tightest md:text-5xl">
                        {t('approach.title')}
                    </h2>
                </FadeIn>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {pillars.map((pillar, index) => (
                        <FadeIn key={pillar} delay={index * 0.05}>
                            <article className="h-full rounded-[28px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-black">
                                <h3 className="text-xl font-semibold tracking-tight">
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
