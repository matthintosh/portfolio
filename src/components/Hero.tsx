import { useAptabase } from '@aptabase/react'
import { useTranslation } from 'react-i18next'
import { FadeIn } from './FadeIn'

export function Hero() {
    const { t } = useTranslation()
    const { trackEvent } = useAptabase()

    return (
        <section className="mx-auto max-w-content px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
            <FadeIn>
                <p className="text-[15px] font-medium text-accent dark:text-accent-dark">
                    {t('hero.role')}
                    <span className="text-ink-secondary dark:text-ink-dark-secondary">
                        {' '}
                        · {t('hero.location')}
                    </span>
                </p>
                <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tightest text-ink md:text-7xl dark:text-ink-dark">
                    {t('hero.name')}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-secondary md:text-xl dark:text-ink-dark-secondary">
                    {t('hero.lead')}
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                    <a
                        href="#contact"
                        onClick={() => trackEvent('click_on_contact_me')}
                        className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90 dark:bg-accent-dark"
                    >
                        {t('hero.contact')}
                    </a>
                    <a
                        href="#parcours"
                        className="inline-flex items-center rounded-full border border-black/10 px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-canvas-muted dark:border-white/15 dark:text-ink-dark dark:hover:bg-canvas-dark-muted"
                    >
                        {t('hero.experience')}
                    </a>
                </div>
            </FadeIn>
        </section>
    )
}
