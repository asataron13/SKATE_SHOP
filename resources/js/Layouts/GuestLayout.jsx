import BrandMark from '@/Components/BrandMark';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-10">
            <div className="w-full max-w-md rounded-[2rem] border-2 border-stone-950 bg-[rgba(255,252,247,0.96)] p-8 shadow-[12px_12px_0_0_rgba(0,0,0,0.14)]">
                <div className="mb-8 flex justify-center">
                    <Link href="/">
                        <BrandMark compact />
                    </Link>
                </div>

                {children}
            </div>
        </div>
    );
}
