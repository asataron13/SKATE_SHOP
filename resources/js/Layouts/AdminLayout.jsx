import ApplicationLogo from '@/Components/ApplicationLogo';
import FlashBanner from '@/Components/FlashBanner';
import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ title, children }) {
    const { auth, shop } = usePage().props;

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100">
            <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-6">
                <aside className="sticky top-6 hidden h-fit w-72 rounded-[2rem] border border-white/10 bg-white/5 p-6 lg:block">
                    <div className="flex items-center gap-3">
                        <ApplicationLogo className="h-12 w-12 rounded-md object-cover" />
                        <div>
                            <div className="font-display text-3xl uppercase tracking-[0.16em]">{shop.name}</div>
                            <div className="text-xs uppercase tracking-[0.28em] text-stone-400">Admin</div>
                        </div>
                    </div>
                    <p className="mt-2 text-sm text-stone-400">{auth.user.name}</p>

                    <nav className="mt-8 space-y-2 text-sm uppercase tracking-[0.18em]">
                        <Link href={route('admin.dashboard')} className="block rounded-xl px-3 py-3 hover:bg-white/10">
                            Dashboard
                        </Link>
                        <Link href={route('admin.products.index')} className="block rounded-xl px-3 py-3 hover:bg-white/10">
                            Products
                        </Link>
                        <Link href={route('admin.orders.index')} className="block rounded-xl px-3 py-3 hover:bg-white/10">
                            Orders
                        </Link>
                        <Link href={route('home')} className="block rounded-xl px-3 py-3 hover:bg-white/10">
                            Back to Shop
                        </Link>
                    </nav>
                </aside>

                <main className="min-w-0 flex-1 space-y-6">
                    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-xs uppercase tracking-[0.35em] text-stone-400">{shop.name} Admin</p>
                                <h1 className="font-display text-4xl uppercase">{title}</h1>
                            </div>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10"
                            >
                                Log Out
                            </Link>
                        </div>
                    </div>

                    <FlashBanner />
                    {children}
                </main>
            </div>
        </div>
    );
}
