import { useAptabase } from '@aptabase/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Theme } from '../hooks/useTheme'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

const links = [
    { href: '#realisations', key: 'nav.highlights' },
    { href: '#product-builder', key: 'nav.productBuilder' },
    { href: '#approche', key: 'nav.approach' },
    { href: '#parcours', key: 'nav.experience' },
    { href: '#contact', key: 'nav.contact' },
] as const

type NavProps = {
    theme: Theme
    onToggleTheme: () => void
}

export function Nav({ theme, onToggleTheme }: NavProps) {
    const { t, i18n } = useTranslation()
    const { trackEvent } = useAptabase()
    const [menuOpen, setMenuOpen] = useState(false)
    const isFrench = i18n.language.startsWith('fr')

    const changeLanguage = (language: 'fr' | 'en') => {
        void i18n.changeLanguage(language)
        trackEvent('change_language')
    }

    return (
        <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/65 shadow-[0_1px_0_rgba(255,255,255,0.55),0_8px_24px_rgba(9,9,11,0.04)] backdrop-blur-2xl backdrop-saturate-150 dark:border-line-dark/70 dark:bg-canvas-dark/65 dark:shadow-[0_1px_0_rgba(255,255,255,0.04),0_8px_24px_rgba(0,0,0,0.28)]">
            <div className="mx-auto flex h-12 max-w-content items-center justify-between px-5 md:h-14 md:px-8">
                <a
                    href="#contenu"
                    className="text-[15px] font-semibold tracking-tight text-ink dark:text-ink-dark"
                >
                    Matthieu Rocher
                </a>

                <nav
                    className="hidden items-center gap-6 lg:flex"
                    aria-label={isFrench ? 'Navigation principale' : 'Primary'}
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-[13px] text-ink-secondary transition-colors hover:text-ink dark:text-ink-dark-secondary dark:hover:text-ink-dark"
                        >
                            {t(link.key)}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <LanguageSwitch
                        isFrench={isFrench}
                        onChange={changeLanguage}
                        label={t('nav.language')}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            onToggleTheme()
                            trackEvent('change_theme')
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-canvas-subtle hover:text-ink dark:text-ink-dark-secondary dark:hover:bg-canvas-dark-subtle dark:hover:text-ink-dark"
                        aria-label={
                            theme === 'dark'
                                ? t('nav.themeToLight')
                                : t('nav.themeToDark')
                        }
                    >
                        {theme === 'dark' ? (
                            <SunIcon className="h-[18px] w-[18px]" />
                        ) : (
                            <MoonIcon className="h-[18px] w-[18px]" />
                        )}
                    </button>
                    <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink lg:hidden dark:text-ink-dark"
                        aria-expanded={menuOpen}
                        aria-label={
                            menuOpen ? t('nav.closeMenu') : t('nav.openMenu')
                        }
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? (
                            <CloseIcon className="h-4 w-4" />
                        ) : (
                            <MenuIcon className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {menuOpen ? (
                <nav
                    className="border-t border-line/70 bg-canvas/80 px-5 py-4 lg:hidden dark:border-line-dark/70 dark:bg-canvas-dark/80"
                    aria-label={isFrench ? 'Navigation mobile' : 'Mobile'}
                >
                    <ul className="flex flex-col gap-3">
                        {links.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="block py-1 text-[17px] text-ink dark:text-ink-dark"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {t(link.key)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            ) : null}
        </header>
    )
}

function LanguageSwitch({
    isFrench,
    onChange,
    label,
}: {
    isFrench: boolean
    onChange: (language: 'fr' | 'en') => void
    label: string
}) {
    return (
        <div
            className="flex items-center rounded-lg border border-line p-0.5 text-[12px] font-medium dark:border-line-dark"
            role="group"
            aria-label={label}
        >
            <button
                type="button"
                onClick={() => onChange('fr')}
                className={`rounded-md px-2 py-1 ${
                    isFrench
                        ? 'bg-ink text-white dark:bg-ink-dark dark:text-canvas-dark'
                        : 'text-ink-secondary dark:text-ink-dark-secondary'
                }`}
                aria-pressed={isFrench}
            >
                FR
            </button>
            <button
                type="button"
                onClick={() => onChange('en')}
                className={`rounded-md px-2 py-1 ${
                    !isFrench
                        ? 'bg-ink text-white dark:bg-ink-dark dark:text-canvas-dark'
                        : 'text-ink-secondary dark:text-ink-dark-secondary'
                }`}
                aria-pressed={!isFrench}
            >
                EN
            </button>
        </div>
    )
}
