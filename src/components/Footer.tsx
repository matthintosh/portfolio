import { useTranslation } from 'react-i18next'
import { Theme } from '../hooks/useTheme'
import { GITHUB_URL, LINKEDIN_URL } from '../lib/constants'

type FooterProps = {
    theme: Theme
    onToggleTheme: () => void
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
    const { t, i18n } = useTranslation()
    const isFrench = i18n.language.startsWith('fr')

    return (
        <footer className="border-t border-line py-10 dark:border-line-dark">
            <div className="mx-auto flex max-w-content flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
                <p className="font-mono text-[12px] text-ink-secondary dark:text-ink-dark-secondary">
                    {t('footer.copyright')}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-[13px]">
                    <button
                        type="button"
                        onClick={() =>
                            void i18n.changeLanguage(isFrench ? 'en' : 'fr')
                        }
                        className="text-ink-secondary hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                    >
                        {isFrench ? 'EN' : 'FR'}
                    </button>
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        className="text-ink-secondary hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                    >
                        {theme === 'dark'
                            ? t('nav.themeToLight')
                            : t('nav.themeToDark')}
                    </button>
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink-secondary hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                    >
                        {t('footer.linkedin')}
                    </a>
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink-secondary hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                    >
                        {t('footer.github')}
                    </a>
                </div>
            </div>
        </footer>
    )
}
