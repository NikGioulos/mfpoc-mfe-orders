/**
 * Stub for a real orders-service backend call. In production this would hit
 * an HTTP endpoint owned by the orders team (e.g. `GET /api/orders?customerId=...`);
 * here it returns hardcoded data with a small artificial delay so the loading
 * state in the UI is observable.
 *
 * Orders carry only the customerId. Customer master data (name, email, etc.)
 * lives behind the customer service — see ./customers.ts.
 *
 * Each order also carries a `mandator` field denormalized at order-creation
 * time. This is a deliberate denormalization — historical orders should keep
 * the mandator they were placed in, even if the customer's current mandator
 * changes.
 */

export type Order = {
    id: string
    customerId: string
    total: number
    mandator: string
}

const mockDb: Order[] = [
    { id: '123', customerId: 'c-100', total: 1250, mandator: '001' },
    { id: '456', customerId: 'c-200', total: 875, mandator: '001' },
    { id: '789', customerId: 'c-100', total: 432, mandator: '001' },
    { id: '101', customerId: 'c-300', total: 999, mandator: '047' },
]

export type OrdersFilter = {
    customerId?: string
    mandator?: string
}

export async function fetchOrders(filter?: OrdersFilter): Promise<Order[]> {
    await new Promise(resolve => setTimeout(resolve, 100))
    let result = mockDb
    if (filter?.customerId) {
        result = result.filter(o => o.customerId === filter.customerId)
    }
    if (filter?.mandator) {
        result = result.filter(o => o.mandator === filter.mandator)
    }
    return result
}
