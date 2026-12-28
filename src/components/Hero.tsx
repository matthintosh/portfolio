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
                <p className="text-[13px] font-medium text-ink-secondary dark:text-ink-dark-secondary">
                    <span className="block sm:inline">
                        {t('hero.kickerPlace')} · {t('hero.kickerRole')}
                    </span>
                    <span className="hidden sm:inline"> · </span>
                    <span className="mt-1 block sm:mt-0 sm:inline">
                        {t('hero.kickerBuilder')}
                    </span>
                </p>
                <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-ink md:text-6xl dark:text-ink-dark">
                    {t('hero.name')}
                </h1>
                <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-ink md:text-2xl dark:text-ink-dark">
                    {t('hero.headline')}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg dark:text-ink-dark-secondary">
                    {t('hero.lead')}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                        href="#contact"
                        onClick={() => trackEvent('click_on_contact_me')}
                        className="inline-flex items-center rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent-hover dark:bg-accent-dark dark:text-canvas-dark dark:hover:bg-accent-dark-hover"
                    >
                        {t('hero.contact')}
                    </a>
                    <a
                        href="#parcours"
                        className="inline-flex items-center rounded-lg border border-line px-4 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-canvas-muted dark:border-line-dark dark:text-ink-dark dark:hover:bg-canvas-dark-muted"
                    >
                        {t('hero.experience')}
                    </a>
                </div>

                <dl className="mt-12 grid gap-6 border-y border-line py-6 sm:grid-cols-3 dark:border-line-dark">
                    {stats.map((stat) => (
                        <div key={stat}>
                            <dt className="text-2xl font-semibold tracking-tight text-ink dark:text-ink-dark">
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
