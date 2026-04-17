import { usePage } from '@inertiajs/react';

export default function FlashBanner() {
    const { flash } = usePage().props;

    if (!flash?.success && !flash?.error) {
        return null;
    }

    const isError = Boolean(flash?.error);
    const message = flash?.error ?? flash?.success;

    return (
        <div
            className={`rounded-2xl border px-4 py-3 text-sm shadow-sm ${
                isError
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}
        >
            {message}
        </div>
    );
}
