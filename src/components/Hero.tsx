import { useAptabase } from '@aptabase/react'
import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'

const stats = ['years', 'pivot', 'products'] as const

export function Hero() {
    const { t } = useTranslation()
    const { trackEvent } = useAptabase()

    return (
        <section className="mx-auto max-w-content px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
            <FadeIn>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-copper md:text-[12px] md:tracking-[0.18em] dark:text-copper-dark">
                    <span className="block sm:inline">
                        {t('hero.kickerPlace')} · {t('hero.kickerRole')}
                    </span>
                    <span className="hidden sm:inline"> · </span>
                    <span className="mt-1 block sm:mt-0 sm:inline">
                        {t('hero.kickerBuilder')}
                    </span>
                </p>
                <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] text-ink md:text-7xl dark:text-ink-dark">
                    {t('hero.name')}
                </h1>
                <p className="mt-5 max-w-2xl font-serif text-2xl italic leading-snug text-ink md:text-3xl dark:text-ink-dark">
                    {t('hero.headline')}
                </p>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary md:text-xl dark:text-ink-dark-secondary">
                    {t('hero.lead')}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                    <a
                        href="#contact"
                        onClick={() => trackEvent('click_on_contact_me')}
                        className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-[15px] font-medium text-canvas transition-colors hover:bg-accent-hover dark:bg-accent-dark dark:text-canvas-dark dark:hover:bg-accent-dark-hover"
                    >
                        {t('hero.contact')}
                    </a>
                    <a
                        href="#parcours"
                        className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent dark:text-ink-dark dark:decoration-line-dark dark:hover:text-accent-dark"
                    >
                        {t('hero.experience')}
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <dl className="mt-12 grid gap-6 border-y border-line py-6 sm:grid-cols-3 dark:border-line-dark">
                    {stats.map((stat) => (
                        <div key={stat}>
                            <dt className="font-mono text-2xl text-ink dark:text-ink-dark">
                                {t(`hero.stats.${stat}.value`)}
                            </dt>
                            <dd className="mt-2 max-w-[16rem] text-[14px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                                {t(`hero.stats.${stat}.label`)}
                            </dd>
                        </div>
                    ))}
                </dl>
            </FadeIn>
        </section>
    )
}
