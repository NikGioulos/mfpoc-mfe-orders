# mfe-orders

Orders micro-frontend. Independently developed and deployed. Mounted
by the shell under `/orders`. Owned by the Orders team.

Runs at <http://localhost:5002>.

## Related repos

| Repo | Role |
|---|---|
| `shell` | Hosts this MFE behind the `/orders` route, supplies `MfeProps` (user, navigate, basePath, selectedMandator). |
| `mfe-contract` | Defines the `MfeProps` / `ShellUser` / `Mandator` types this MFE consumes via `file:../mfe-contract`. |

## Run

```bash
npm install
npm run dev
```

The Vite dev server serves the federated entry at
`http://localhost:5002/remoteEntry.js` — that URL is what the shell's
runtime manifest points at. You can run this MFE on its own (the
standalone wrapper in `src/Standalone.tsx` mocks the shell's props), but
the production deploy target is "expose `./OrdersApp` and let the
shell mount it".

## What it exposes

`vite.config.ts` declares the federation surface:

```ts
federation({
  name: 'orders',
  filename: 'remoteEntry.js',
  exposes: {
    './OrdersApp': './src/bootstrap.tsx',
  },
  shared: { react, react-dom, react-router-dom },
})
```

The only contract this MFE exposes is the default export of
`src/bootstrap.tsx`, which is a one-line re-export of `OrdersApp`.

## The exposed component

`src/OrdersApp.tsx` is a React component accepting `MfeProps`:

```ts
import type { MfeProps } from 'mfe-contract'

export default function OrdersApp({ user, basePath, navigate, selectedMandator }: MfeProps) {
  // ... renders an order list scoped to the mandator (and optionally a customer) ...
}
```

The shell guarantees `selectedMandator` is non-null at the point this
MFE renders — see the shell's MfeHost gate.

This MFE has its own nested routes:
- `/` — list of orders, optionally filtered by a `?customerId` search param
- `/:id` — order details

The list is filtered by **both** `selectedMandator` AND the optional
`customerId` query param. When entered with a `?customerId`, the
heading shows the customer's name (fetched from the customer service
on demand) and a "← Back to customers" button navigates back to
`/customers`. The cross-MFE flow is URL-driven — no direct dependency
on `mfe-customers`.

## Data and services

- `src/services/orders.ts` — orders client. `fetchOrders({ customerId?, mandator? })`.
- `src/services/customers.ts` — customer client (a separate copy from `mfe-customers`'s; each MFE owns its own client to the same backend, by design).

Both are stubs today; replace `mockDb + setTimeout` with real `fetch()`
calls when a backend is ready.

Orders carry a denormalized `mandator` field — historical orders keep
the mandator they were placed in, even if the customer's current
mandator later changes.

## Permission

The shell only mounts this MFE for users with the `orders.read`
permission (configured in the shell's manifest, not here). The MFE can
do further internal permission checks via `user.permissions` if needed
— defense in depth — but the shell-level gate stops unauthorized users
from even loading the bundle.

## Adding this MFE to a shell

In the shell's manifest, add:

```json
{
  "key": "orders",
  "label": "Orders",
  "path": "/orders",
  "entry": "http://localhost:5002/remoteEntry.js",
  "module": "orders/OrdersApp",
  "requiredPermission": "orders.read"
}
```

No code change is needed in the shell repo.

## Files

```
src/
├── OrdersApp.tsx          the exposed component — the shared UI
├── bootstrap.tsx          export { default } from './OrdersApp' — federation surface
├── Standalone.tsx         standalone-dev wrapper with mock MfeProps
├── main.tsx               standalone-dev bootstrap — never reached via federation
├── services/
│   ├── orders.ts          client to the order-service backend (stub today)
│   └── customers.ts       client to the customer-service backend (stub; orders' own copy)
└── index.css              styling
vite.config.ts             federation config (name, exposes, shared deps)
```
