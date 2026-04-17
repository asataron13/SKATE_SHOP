import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';

function StatCard({ label, value }) {
    return (
        <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6">
            <div className="text-xs uppercase tracking-[0.28em] text-stone-400">{label}</div>
            <div className="mt-3 font-display text-5xl uppercase">{value}</div>
        </div>
    );
}

export default function Dashboard({ stats, recentOrders, lowStockProducts }) {
    return (
        <AdminLayout title="Dashboard">
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Products" value={stats.products} />
                <StatCard label="Orders" value={stats.orders} />
                <StatCard label="Customers" value={stats.customers} />
                <StatCard label="Revenue" value={formatCurrency(stats.revenue)} />
            </section>

            <section className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                    <h2 className="font-display text-3xl uppercase">Recent Orders</h2>
                    <div className="mt-5 space-y-3">
                        {recentOrders.map((order) => (
                            <div key={order.id} className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4">
                                <div className="flex justify-between gap-4">
                                    <div>
                                        <div className="font-display text-2xl uppercase">{order.order_number}</div>
                                        <div className="text-sm text-stone-400">{order.customer_name}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm uppercase tracking-[0.2em] text-stone-400">{order.status}</div>
                                        <div className="mt-1 font-semibold">{formatCurrency(order.total_amount)}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                    <h2 className="font-display text-3xl uppercase">Low Stock Watch</h2>
                    <div className="mt-5 space-y-3">
                        {lowStockProducts.map((product) => (
                            <div key={product.id} className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4">
                                <div className="flex justify-between gap-4">
                                    <div>
                                        <div className="font-display text-2xl uppercase">{product.name}</div>
                                        <div className="text-sm text-stone-400">{product.brand}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs uppercase tracking-[0.2em] text-stone-400">Stock</div>
                                        <div className="mt-1 font-semibold">{product.stock}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </AdminLayout>
    );
}
