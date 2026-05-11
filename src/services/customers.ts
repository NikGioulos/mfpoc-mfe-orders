/**
 * Stub for a real customer-service backend call. In production this would
 * hit an HTTP endpoint owned by the customers team (e.g. `GET /api/customers/{id}`);
 * here it returns hardcoded data with a small artificial delay so the loading
 * state in the UI is observable.
 *
 * The orders MFE owns its own client to the customer service; it does NOT
 * import anything from mfe-customers. Customer master data lives outside
 * either MFE's UI layer.
 */

export type Customer = {
    id: string
    name: string
    email: string
}

const mockDb: Record<string, Customer> = {
    'c-100': { id: 'c-100', name: 'Acme Corp', email: 'contact@acme.example' },
    'c-200': { id: 'c-200', name: 'Globex Inc', email: 'hello@globex.example' },
    'c-300': { id: 'c-300', name: 'Initech', email: 'info@initech.example' },
    'c-400': { id: 'c-400', name: 'Soylent Corp', email: 'sales@soylent.example' },
}

export async function fetchCustomerById(id: string): Promise<Customer | null> {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 100))
    return mockDb[id] ?? null
}
