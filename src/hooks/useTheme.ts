import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY } from '../lib/constants'

export type Theme = 'light' | 'dark'

function getSystemTheme(): Theme {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
}

function getStoredTheme(): Theme | null {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
}

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
        themeColor.setAttribute(
            'content',
            theme === 'dark' ? '#09090B' : '#FFFFFF'
        )
    }
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === 'undefined') {
            return 'light'
        }
        return getStoredTheme() ?? getSystemTheme()
    })
    const [followsSystem, setFollowsSystem] = useState(() => {
        if (typeof window === 'undefined') {
            return true
        }
        return getStoredTheme() === null
    })

    useEffect(() => {
        applyTheme(theme)
    }, [theme])

    useEffect(() => {
        if (!followsSystem) {
            return
        }

        const media = window.matchMedia('(prefers-color-scheme: dark)')
        const onChange = () => {
            setTheme(media.matches ? 'dark' : 'light')
        }

        media.addEventListener('change', onChange)
        return () => media.removeEventListener('change', onChange)
    }, [followsSystem])

    const toggleTheme = () => {
        setTheme((current) => {
            const next = current === 'light' ? 'dark' : 'light'
            localStorage.setItem(THEME_STORAGE_KEY, next)
            return next
        })
        setFollowsSystem(false)
    }

    return { theme, toggleTheme }
}
