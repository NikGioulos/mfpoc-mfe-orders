import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useNavigate } from 'react-router-dom'
import './index.css'
import OrdersApp from './OrdersApp'
import type { Mandator, ShellUser } from 'mfe-contract'

/**
 * Standalone-dev entry. Only runs when this MFE is opened directly in a
 * browser (http://localhost:5002). Production never hits this file — the
 * shell only loads remoteEntry.js → federation expose → OrdersApp.
 *
 * Mocks the shell's MfeProps so we exercise the *real* component the shell
 * will load, not a Vite-scaffold demo. Update the mock as needed when
 * developing features that depend on the user's roles, permissions or the
 * selected mandator.
 */
const mockUser: ShellUser = {
    username: 'standalone-dev',
    roles: ['admin'],
    permissions: ['orders.read'],
}

const mockMandator: Mandator = {
    id: '001',
    name: 'Switzerland',
}

function Standalone() {
    const navigate = useNavigate()
    return (
        <OrdersApp
            user={mockUser}
            basePath=""
            navigate={navigate}
            selectedMandator={mockMandator}
        />
    )
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Standalone />
        </BrowserRouter>
    </StrictMode>,
)
