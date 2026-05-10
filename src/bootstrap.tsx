import { Routes, Route, Link } from 'react-router-dom'
import type { MfeProps } from 'mfe-contract'

function OrdersList({ basePath }: { basePath: string }) {
    return (
        <div>
            <h3>Orders List</h3>
            <ul>
                <li><Link to={`${basePath}/123`}>Order #123</Link></li>
                <li><Link to={`${basePath}/456`}>Order #456</Link></li>
            </ul>
        </div>
    )
}

function OrderDetails() {
    return <div>Order Details</div>
}

export default function OrdersApp({ user, basePath }: MfeProps) {
    return (
        <div style={{ padding: 20 }}>
            <h2>Orders Module</h2>
            <p>Logged user: {user.username}</p>

            <Routes>
                <Route path="/" element={<OrdersList basePath={basePath} />} />
                <Route path=":id" element={<OrderDetails />} />
            </Routes>
        </div>
    )
}
