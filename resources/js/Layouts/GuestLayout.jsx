import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, router, usePage } from '@inertiajs/react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

const HIGHLIGHTS = [
    'Multi-tenant — your data is yours alone',
    'Clients, projects & invoices in one place',
    'PDF invoice export with one click',
    'Realistic demo data, reset daily',
];

export default function GuestLayout({ children, title, subtitle, showDemo = true }) {
    const { flash = {} } = usePage().props;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 antialiased lg:grid lg:grid-cols-2">
            {/* Brand panel */}
            <aside className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -top-20 -left-20 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-indigo-500/40 via-fuchsia-500/20 to-transparent blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-3xl" />
                    <div
                        className="absolute inset-0 opacity-[0.05]"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                            maskImage:
                                'radial-gradient(ellipse at center, black 30%, transparent 75%)',
                        }}
                    />
                </div>

                <Link href="/" className="relative z-10 inline-flex items-center gap-3">
                    <ApplicationLogo />
                    <span className="text-xl font-semibold tracking-tight">
                        FreelanceHub
                    </span>
                </Link>

                <div className="relative z-10 max-w-md">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur">
                        <Sparkles className="h-3 w-3 text-indigo-300" />
                        A simple CRM for freelancers
                    </div>
                    <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight">
                        Run your freelance business from{' '}
                        <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-transparent">
                            one focused workspace
                        </span>
                        .
                    </h2>
                    <ul className="mt-8 space-y-3">
                        {HIGHLIGHTS.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-3 text-sm text-slate-300"
                            >
                                <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                                    <Check className="h-3 w-3" />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative z-10 text-xs text-slate-500">
                    © FreelanceHub · A portfolio project
                </div>
            </aside>

            {/* Form panel */}
            <main className="relative flex min-h-screen flex-col bg-white text-slate-900">
                <div className="flex items-center justify-between px-6 py-5 lg:hidden">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <ApplicationLogo />
                        <span className="text-base font-semibold tracking-tight">
                            FreelanceHub
                        </span>
                    </Link>
                    <Link
                        href="/"
                        className="text-sm font-medium text-slate-500 hover:text-slate-900"
                    >
                        ← Home
                    </Link>
                </div>

                <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
                    <div className="w-full max-w-md">
                        {(title || subtitle) && (
                            <div className="mb-8">
                                {title && (
                                    <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                                        {title}
                                    </h1>
                                )}
                                {subtitle && (
                                    <p className="mt-2 text-sm text-slate-600">
                                        {subtitle}
                                    </p>
                                )}
                            </div>
                        )}

                        {flash.error && (
                            <div className="mb-5 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                                {flash.error}
                            </div>
                        )}
                        {flash.success && (
                            <div className="mb-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                                {flash.success}
                            </div>
                        )}

                        {children}

                        {showDemo && (
                            <div className="mt-8 rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
                                        <Sparkles className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-semibold text-slate-900">
                                            No account? Try the demo.
                                        </div>
                                        <p className="mt-1 text-xs text-slate-600">
                                            One click into a fully seeded workspace. Resets daily.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => router.post('/demo-login')}
                                            className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                        >
                                            Launch demo workspace
                                            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
