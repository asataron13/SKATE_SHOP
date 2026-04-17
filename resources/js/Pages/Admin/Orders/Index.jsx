import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { usePage, useForm } from '@inertiajs/react';

function StatusForm({ order }) {
    const { shop } = usePage().props;
    const form = useForm({ status: order.status });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                form.patch(route('admin.orders.update', order.id));
            }}
            className="flex gap-2"
        >
            <select
                value={form.data.status}
                onChange={(e) => form.setData('status', e.target.value)}
                className="rounded-full border border-white/15 bg-black/20 px-3 py-2 text-sm text-white"
            >
                {Object.entries(shop.orderStatuses).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                ))}
            </select>
            <button className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-stone-950">
                Save
            </button>
        </form>
    );
}

export default function Orders({ orders }) {
    return (
        <AdminLayout title="Orders">
            <section className="space-y-4 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                {orders.map((order) => (
                    <div key={order.id} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                            <div>
                                <div className="font-display text-3xl uppercase">{order.order_number}</div>
                                <div className="mt-1 text-sm text-stone-400">
                                    {order.customer_name} • {order.customer_email} • {order.payment_method.replace('_', ' ')}
                                </div>
                                <div className="mt-4 space-y-1 text-sm text-stone-300">
                                    {order.items.map((item) => (
                                        <div key={item.id}>
                                            {item.product_name} x {item.quantity}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3 xl:text-right">
                                <div className="font-display text-3xl">{formatCurrency(order.total_amount)}</div>
                                <StatusForm order={order} />
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </AdminLayout>
    );
}
