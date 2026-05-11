import { useEffect, useState } from 'react'
import { Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom'
import type { AuditApi, Mandator, MfeProps } from 'mfe-contract'
import { fetchCustomerById, type Customer } from './services/customers'
import { fetchOrders, type Order } from './services/orders'

type OrdersListProps = {
    basePath: string
    navigate: (to: string) => void
    mandator: Mandator
}

function OrdersList({ basePath, navigate, mandator }: OrdersListProps) {
    const [params] = useSearchParams()
    const customerId = params.get('customerId')

    const [orders, setOrders] = useState<Order[] | null>(null)
    // customerId -> Customer | null  (null = looked up but not found).
    // Absent key = still loading.
    const [customers, setCustomers] = useState<Map<string, Customer | null>>(new Map())
    // Tracks the (customerId, mandatorId) the current state belongs to. When
    // either changes, we reset state *during render* — see
    // https://react.dev/learn/you-might-not-need-an-effect.
    const fetchKey = `${customerId ?? ''}|${mandator.id}`
    const [fetchedFor, setFetchedFor] = useState<string | null>(null)

    if (fetchedFor !== fetchKey) {
        setFetchedFor(fetchKey)
        setOrders(null)
        setCustomers(new Map())
    }

    useEffect(() => {
        let active = true
        ;(async () => {
            const fetched = await fetchOrders({
                ...(customerId ? { customerId } : {}),
                mandator: mandator.id,
            })
            if (!active) return
            setOrders(fetched)

            const uniqueIds = [...new Set(fetched.map(o => o.customerId))]
            const results = await Promise.all(
                uniqueIds.map(id => fetchCustomerById(id).then(c => [id, c] as const)),
            )
            if (!active) return
            setCustomers(new Map(results))
        })()
        return () => {
            active = false
        }
    }, [customerId, mandator.id])

    const heading = (() => {
        if (!customerId) return `Orders List — ${mandator.name}`
        if (!customers.has(customerId)) return `Orders for customer ${customerId}…`
        const c = customers.get(customerId)
        if (c === null) return `Orders for unknown customer ${customerId}`
        return `Orders for ${c!.name} (${customerId}) — ${mandator.name}`
    })()

    return (
        <div>
            <h3>{heading}</h3>

            {customerId && (
                <button
                    onClick={() => navigate('/customers')}
                    style={{
                        padding: '4px 10px',
                        marginBottom: 12,
                        border: '1px solid var(--border)',
                        borderRadius: 4,
                        background: 'var(--bg)',
                        cursor: 'pointer',
                    }}
                >
                    ← Back to customers
                </button>
            )}

            {orders === null ? (
                <p style={{ color: 'var(--text)' }}>Loading orders…</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {orders.map(o => {
                        const customer = customers.get(o.customerId)
                        const name = customer === undefined
                            ? '…'
                            : customer === null
                                ? 'Unknown'
                                : customer.name
                        return (
                            <li key={o.id} style={{ padding: '6px 0' }}>
                                <Link to={`${basePath}/${o.id}`}>
                                    Order #{o.id} — {name} — ${o.total}
                                </Link>
                            </li>
                        )
                    })}
                    {orders.length === 0 && (
                        <li style={{ padding: '6px 0', color: 'var(--text)' }}>
                            No orders.
                        </li>
                    )}
                </ul>
            )}
        </div>
    )
}

function OrderDetails({ audit, mandator }: { audit: AuditApi; mandator: Mandator }) {
    const { id } = useParams<{ id: string }>()

    useEffect(() => {
        if (!id) return
        audit.emit({
            type: 'order.viewed',
            payload: { orderId: id, mandatorId: mandator.id },
        })
    }, [id, mandator.id, audit])

    return <div>Order Details — #{id}</div>
}

export default function OrdersApp({
    user,
    basePath,
    navigate,
    selectedMandator,
    audit,
}: MfeProps) {
    return (
        <div style={{ padding: 20 }}>
            <h2>Orders Module</h2>
            <p>Logged user: {user.username}</p>

            <Routes>
                <Route
                    path="/"
                    element={
                        <OrdersList
                            basePath={basePath}
                            navigate={navigate}
                            mandator={selectedMandator}
                        />
                    }
                />
                <Route
                    path=":id"
                    element={<OrderDetails audit={audit} mandator={selectedMandator} />}
                />
            </Routes>
        </div>
    )
}
