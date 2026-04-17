import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <form onSubmit={submit}>
                <div className="text-center">
                    <h1 className="font-display text-5xl uppercase leading-none">Create Your Account</h1>
                    <p className="mt-3 text-sm text-stone-500">
                        Set up your profile so your next skate build checks out in seconds.
                    </p>
                </div>

                <div className="mt-8">
                    <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Full Name</label>
                    <input
                        id="name"
                        name="name"
                        value={data.name}
                        className="block w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3"
                        autoComplete="name"
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4">
                    <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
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
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-stone-500">Confirm Password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="block w-full rounded-[1rem] border-2 border-stone-950 bg-white px-4 py-3"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                    <Link href={route('login')} className="text-sm text-stone-600 underline">
                        Already have an account?
                    </Link>

                    <button className="rounded-full bg-stone-950 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white" disabled={processing}>
                        Create Account
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
