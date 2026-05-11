import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import Standalone from './Standalone'

/**
 * Standalone-dev entry. Only runs when this MFE is opened directly in a
 * browser (http://localhost:5002). Production never hits this file — the
 * shell only loads remoteEntry.js → federation expose → OrdersApp.
 *
 * Standalone (and its mock MfeProps) lives in ./Standalone so this file
 * stays a pure bootstrap with no component definitions — react-refresh
 * wants files to export only components OR only non-components, never mix.
 */
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Standalone />
        </BrowserRouter>
    </StrictMode>,
)
