/**
 * Stub for a real orders-service backend call. In production this would hit
 * an HTTP endpoint owned by the orders team (e.g. `GET /api/orders?customerId=...`);
 * here it returns hardcoded data with a small artificial delay so the loading
 * state in the UI is observable.
 *
 * Orders carry only the customerId. Customer master data (name, email, etc.)
 * lives behind the customer service — see ./customers.ts.
 */

export type Order = {
    id: string
    customerId: string
    total: number
}

const mockDb: Order[] = [
    { id: '123', customerId: 'c-100', total: 1250 },
    { id: '456', customerId: 'c-200', total: 875 },
    { id: '789', customerId: 'c-100', total: 432 },
    { id: '101', customerId: 'c-300', total: 999 },
]

export type OrdersFilter = {
    customerId?: string
}

export async function fetchOrders(filter?: OrdersFilter): Promise<Order[]> {
    await new Promise(resolve => setTimeout(resolve, 100))
    if (filter?.customerId) {
        return mockDb.filter(o => o.customerId === filter.customerId)
    }
    return mockDb
}
