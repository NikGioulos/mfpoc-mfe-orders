import { useNavigate } from 'react-router-dom'
import OrdersApp from './OrdersApp'
import type { AuditApi, Mandator, ShellUser } from 'mfe-contract'

/**
 * Standalone-dev wrapper. Mocks the shell's MfeProps so we exercise the
 * *real* OrdersApp the shell will load. Only loaded by main.tsx for
 * direct-browser development; never reached in production.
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

const mockAudit: AuditApi = {
    emit: e => console.log('[standalone audit]', e.type, e.payload ?? {}),
}

export default function Standalone() {
    const navigate = useNavigate()
    return (
        <OrdersApp
            user={mockUser}
            basePath=""
            navigate={navigate}
            selectedMandator={mockMandator}
            audit={mockAudit}
        />
    )
}
