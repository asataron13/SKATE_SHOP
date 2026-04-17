import BrandMark from '@/Components/BrandMark';
import { Link, usePage } from '@inertiajs/react';

function IconButton({ children, href, count }) {
    const content = (
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-950 bg-white transition hover:-translate-y-0.5 hover:bg-stone-950 hover:text-white">
            {children}
            {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                    {count}
                </span>
            )}
        </span>
    );

    return href ? <Link href={href}>{content}</Link> : content;
}

export default function ShopHeader() {
    const { auth, cart, shop } = usePage().props;
    const user = auth?.user;

    return (
        <header className="rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.92)] p-5 shadow-[10px_10px_0_0_rgba(0,0,0,0.14)]">
            <div className="mb-4 flex justify-center border-b border-stone-300 pb-3 text-xs uppercase tracking-[0.45em] text-stone-500">
                {shop.tagline}
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <Link href={route('home')}>
                    <BrandMark />
                </Link>

                <nav className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.18em] text-stone-600">
                    <Link href={route('home')} className="rounded-full px-3 py-2 hover:bg-stone-200">
                        Home
                    </Link>
                    <Link href={route('shop.category')} className="rounded-full px-3 py-2 hover:bg-stone-200">
                        Shop
                    </Link>
                    {user && (
                        <Link href={route('dashboard')} className="rounded-full px-3 py-2 hover:bg-stone-200">
                            Account
                        </Link>
                    )}
                    {user?.role === 'admin' && (
                        <Link href={route('admin.dashboard')} className="rounded-full px-3 py-2 hover:bg-stone-200">
                            Admin
                        </Link>
                    )}
                </nav>

                <div className="flex items-center gap-3 self-start lg:self-auto">
                    {!user ? (
                        <>
                            <Link
                                href={route('login')}
                                className="rounded-full border-2 border-stone-950 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] transition hover:bg-stone-950 hover:text-white"
                            >
                                Log In
                            </Link>
                            <Link
                                href={route('register')}
                                className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5"
                            >
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <>
                            <div className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm">
                                {user.name}
                            </div>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="rounded-full border-2 border-stone-950 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] transition hover:bg-stone-950 hover:text-white"
                            >
                                Log Out
                            </Link>
                        </>
                    )}
                    <IconButton href={route('cart.index')} count={cart?.count}>
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                            <path d="M3 4h2l2.4 10.5a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.76L21 7H7" />
                            <circle cx="10" cy="19" r="1.3" />
                            <circle cx="18" cy="19" r="1.3" />
                        </svg>
                    </IconButton>
                </div>
            </div>
        </header>
    );
}
