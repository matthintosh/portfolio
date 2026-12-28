import React from 'react'
import ReactDOM from 'react-dom/client'
import { AptabaseProvider } from '@aptabase/react'
import App from './App.tsx'
import { API_KEY_APTABASE } from './config/aptabase.ts'
import './i18n/i18n.ts'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AptabaseProvider
            appKey={API_KEY_APTABASE}
            options={{ appVersion: '2.0.0' }}
        >
            <App />
        </AptabaseProvider>
    </React.StrictMode>
)
