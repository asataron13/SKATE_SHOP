import ProductArtwork from '@/Components/ProductArtwork';
import ShopLayout from '@/Layouts/ShopLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ orders, cartSummary }) {
    return (
        <ShopLayout title="Account">
            <Head title="Account" />

            <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
                <div className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Customer Dashboard</p>
                    <h1 className="mt-3 font-display text-5xl uppercase leading-none">Track Your Orders</h1>
                    <p className="mt-4 max-w-xl text-stone-600">
                        Review your recent purchases, revisit the shop, and keep your next setup moving.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href={route('shop.category')} className="rounded-full bg-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white">
                            Continue Shopping
                        </Link>
                        <Link href={route('profile.edit')} className="rounded-full border-2 border-stone-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em]">
                            Edit Profile
                        </Link>
                    </div>
                </div>

                <div className="rounded-[2rem] border-2 border-stone-950 bg-stone-950 p-6 text-stone-50 shadow-[8px_8px_0_0_rgba(0,0,0,0.2)]">
                    <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Current Cart</p>
                    <div className="mt-4 font-display text-6xl">{cartSummary.count}</div>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-stone-400">Items Ready To Roll</p>
                    <div className="mt-6 space-y-2 text-sm text-stone-300">
                        <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(cartSummary.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(cartSummary.shipping)}</span></div>
                        <div className="flex justify-between text-white"><span>Total</span><span>{formatCurrency(cartSummary.total)}</span></div>
                    </div>
                </div>
            </section>

            <section className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-6 shadow-[8px_8px_0_0_rgba(0,0,0,0.12)]">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Order History</p>
                        <h2 className="font-display text-4xl uppercase">Recent Orders</h2>
                    </div>
                    <Link href={route('cart.index')} className="rounded-full border-2 border-stone-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                        View Cart
                    </Link>
                </div>

                <div className="space-y-4">
                    {orders.length === 0 && (
                        <div className="rounded-[1.5rem] border border-dashed border-stone-300 p-8 text-center text-stone-500">
                            No orders yet. Your next setup is one click away.
                        </div>
                    )}

                    {orders.map((order) => (
                        <Link
                            key={order.id}
                            href={route('orders.confirmation', order.id)}
                            className="grid gap-4 rounded-[1.5rem] border border-stone-300 bg-white p-4 transition hover:border-stone-950 lg:grid-cols-[120px,1fr,160px]"
                        >
                            <ProductArtwork
                                artwork={order.items[0]?.artwork}
                                category={order.items[0]?.category}
                                name={order.items[0]?.product_name}
                                className="min-h-[8rem]"
                            />
                            <div>
                                <div className="text-xs uppercase tracking-[0.25em] text-stone-500">{order.order_number}</div>
                                <div className="mt-2 font-display text-3xl uppercase">{order.items[0]?.product_name ?? 'Order'}</div>
                                <div className="mt-2 text-sm text-stone-600">
                                    {order.items.length} item(s) • {order.payment_method.replace('_', ' ')}
                                </div>
                            </div>
                            <div className="lg:text-right">
                                <div className="text-xs uppercase tracking-[0.25em] text-stone-500">{order.status}</div>
                                <div className="mt-2 font-display text-3xl">{formatCurrency(order.total_amount)}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </ShopLayout>
    );
}
