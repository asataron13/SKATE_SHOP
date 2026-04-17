import FlashBanner from '@/Components/FlashBanner';
import ShopHeader from '@/Components/ShopHeader';
import ShopSidebar from '@/Components/ShopSidebar';
import { Head } from '@inertiajs/react';

export default function ShopLayout({ children, title, currentCategory = null }) {
    return (
        <>
            <Head title={title} />

            <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:px-6">
                <ShopHeader />
                <FlashBanner />

                <div className="shop-grid gap-6">
                    <ShopSidebar currentCategory={currentCategory} />
                    <main className="space-y-6">{children}</main>
                </div>
            </div>
        </>
    );
}
