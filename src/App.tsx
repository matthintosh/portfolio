import { useAptabase } from '@aptabase/react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Highlights } from './components/Highlights'
import { Nav } from './components/Nav'
import { ProductBuilder } from './components/ProductBuilder'
import { useTheme } from './hooks/useTheme'

function App() {
    const { trackEvent } = useAptabase()
    const { i18n } = useTranslation()
    const { theme, toggleTheme } = useTheme()

    useEffect(() => {
        const timeout = window.setTimeout(() => {
            trackEvent('visit_portfolio')
        }, 2000)
        return () => window.clearTimeout(timeout)
    }, [trackEvent])

    useEffect(() => {
        document.documentElement.lang = i18n.language.startsWith('fr')
            ? 'fr'
            : 'en'
    }, [i18n.language])

    return (
        <div className="min-h-screen">
            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
            >
                {i18n.language.startsWith('fr')
                    ? 'Aller au contenu'
                    : 'Skip to content'}
            </a>
            <Nav theme={theme} onToggleTheme={toggleTheme} />
            <main id="contenu">
                <Hero />
                <Highlights />
                <ProductBuilder />
                <Approach />
                <Experience />
                <Contact />
            </main>
            <Footer theme={theme} onToggleTheme={toggleTheme} />
        </div>
    )
}

export default App
