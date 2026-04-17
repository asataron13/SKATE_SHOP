import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log In" />

            {status && <div className="mb-4 text-sm font-medium text-green-600">{status}</div>}

            <form onSubmit={submit}>
                <div className="text-center">
                    <h1 className="font-display text-5xl uppercase leading-none">Login To Your Account</h1>
                    <p className="mt-3 text-sm text-stone-500">
                        Hit the park faster by signing in to your skate shop account.
                    </p>
                </div>

                <div className="mt-8">
                    <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="block w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center gap-3">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="text-sm text-stone-600">Remember me</span>
                    </label>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                    {canResetPassword && (
                        <Link href={route('password.request')} className="text-sm text-stone-600 underline">
                            Forgot your password?
                        </Link>
                    )}

                    <button className="rounded-full bg-stone-950 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white" disabled={processing}>
                        Log In
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-stone-500">
                    Don&apos;t have an account?{' '}
                    <Link href={route('register')} className="font-semibold text-blue-600">
                        Sign up
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
