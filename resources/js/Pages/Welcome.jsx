import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Users,
    Briefcase,
    FileText,
    LayoutDashboard,
    ArrowRight,
    Check,
    Shield,
    Zap,
    Code2,
    Sparkles,
} from 'lucide-react';

const FEATURES = [
    {
        icon: Users,
        title: 'Client management',
        body: 'Search, filter, and tag clients. View linked projects and invoices in one place.',
    },
    {
        icon: Briefcase,
        title: 'Project tracking',
        body: 'Status workflow from planning to completion. Budgets, dates, and deadlines.',
    },
    {
        icon: FileText,
        title: 'Invoices + PDF',
        body: 'Dynamic line items, live totals, status workflow, and one-click PDF export.',
    },
    {
        icon: LayoutDashboard,
        title: 'Dashboard',
        body: 'Revenue trends, outstanding balances, project mix, and upcoming deadlines.',
    },
];

const HIGHLIGHTS = [
    'Multi-tenant via global scope — users only ever see their own data',
    'Laravel 11 + React + Inertia + shadcn/ui',
    'Dynamic invoice line items with live totals',
    'PDF generation via dompdf',
    'Auto-resetting demo data so the sandbox stays clean',
];

const STATS = [
    { value: '4', label: 'Core modules' },
    { value: '100%', label: 'Multi-tenant' },
    { value: 'PDF', label: 'Invoice export' },
    { value: 'Daily', label: 'Demo reset' },
];

export default function Welcome() {
    const { auth, flash = {} } = usePage().props;

    return (
        <>
            <Head title="FreelanceHub — A simple CRM for freelancers" />

            <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 antialiased">
                {/* Ambient background */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute -top-40 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/30 via-fuchsia-500/10 to-transparent blur-3xl" />
                    <div className="absolute top-1/3 -right-32 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-3xl" />
                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                            maskImage:
                                'radial-gradient(ellipse at top, black 40%, transparent 75%)',
                        }}
                    />
                </div>

                {/* Header */}
                <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-semibold tracking-tight">
                            FreelanceHub
                        </span>
                    </div>
                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
                            >
                                Go to dashboard
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-md px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                {/* Flash error banner */}
                {flash.error && (
                    <div className="relative z-10 mx-auto max-w-3xl px-6 pt-4">
                        <div className="rounded-md border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                            {flash.error}
                        </div>
                    </div>
                )}

                {/* Hero */}
                <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-16 text-center sm:pt-24">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        Live demo · Laravel 11 + React + Inertia
                    </span>

                    <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
                        A simple CRM for{' '}
                        <span className="bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-transparent">
                            freelancers
                        </span>
                        .
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
                        Manage clients, track projects, send invoices, and export polished
                        PDFs — all in one focused, multi-tenant SaaS.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => router.post('/demo-login')}
                            className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-lg shadow-white/10 transition hover:bg-slate-200"
                        >
                            Try the demo
                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                        </button>
                        {!auth.user && (
                            <Link
                                href="/login"
                                className="rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur transition hover:bg-white/10"
                            >
                                Log in
                            </Link>
                        )}
                    </div>
                    <p className="mt-4 text-xs text-slate-500">
                        No signup required · Realistic seed data, reset daily
                    </p>

                    {/* Stats */}
                    <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:grid-cols-4">
                        {STATS.map((s) => (
                            <div
                                key={s.label}
                                className="bg-slate-950/40 px-4 py-5 backdrop-blur"
                            >
                                <div className="text-2xl font-semibold tracking-tight text-white">
                                    {s.value}
                                </div>
                                <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Dashboard preview */}
                <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
                    <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2 shadow-2xl shadow-indigo-500/10 backdrop-blur">
                        <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                            {/* Window chrome */}
                            <div className="flex items-center gap-2 border-b border-white/10 bg-slate-950/60 px-4 py-3">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                                <div className="ml-4 rounded-md bg-white/5 px-3 py-1 text-xs text-slate-400">
                                    freelancehub.app/dashboard
                                </div>
                            </div>
                            {/* Faux dashboard */}
                            <div className="grid gap-4 p-6 sm:grid-cols-3">
                                {[
                                    { label: 'Active projects', value: '12', tone: 'indigo' },
                                    { label: 'Outstanding', value: '$8,420', tone: 'fuchsia' },
                                    { label: 'Paid this month', value: '$24,180', tone: 'emerald' },
                                ].map((card) => (
                                    <div
                                        key={card.label}
                                        className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
                                    >
                                        <div className="text-xs uppercase tracking-wider text-slate-500">
                                            {card.label}
                                        </div>
                                        <div className="mt-2 text-2xl font-semibold text-white">
                                            {card.value}
                                        </div>
                                        <div
                                            className={`mt-3 h-1 w-full rounded-full bg-gradient-to-r ${
                                                card.tone === 'indigo'
                                                    ? 'from-indigo-500/60 to-indigo-500/10'
                                                    : card.tone === 'fuchsia'
                                                      ? 'from-fuchsia-500/60 to-fuchsia-500/10'
                                                      : 'from-emerald-500/60 to-emerald-500/10'
                                            }`}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-white/10 px-6 pb-6">
                                <div className="text-xs uppercase tracking-wider text-slate-500">
                                    Revenue trend
                                </div>
                                <div className="mt-3 flex h-32 items-end gap-1.5">
                                    {[40, 55, 35, 70, 45, 80, 65, 90, 75, 95, 85, 100].map(
                                        (h, i) => (
                                            <div
                                                key={i}
                                                style={{ height: `${h}%` }}
                                                className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/30 to-fuchsia-500/60"
                                            />
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="relative z-10 border-t border-white/5 bg-slate-950/50 backdrop-blur">
                    <div className="mx-auto max-w-6xl px-6 py-20">
                        <div className="max-w-2xl">
                            <div className="text-xs font-medium uppercase tracking-wider text-indigo-400">
                                Everything you need
                            </div>
                            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                                Built for the way freelancers actually work.
                            </h2>
                            <p className="mt-3 text-slate-400">
                                No bloat, no kitchen sink. Just the four modules that move the
                                business forward — designed to feel calm and stay out of your way.
                            </p>
                        </div>
                        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {FEATURES.map(({ icon: Icon, title, body }) => (
                                <div
                                    key={title}
                                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition hover:border-white/20 hover:from-white/[0.06]"
                                >
                                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-indigo-300">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="text-base font-semibold text-white">
                                        {title}
                                    </div>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                                        {body}
                                    </p>
                                    <div className="absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Highlights */}
                <section className="relative z-10 border-t border-white/5">
                    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-5">
                        <div className="lg:col-span-2">
                            <div className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                                Senior fundamentals
                            </div>
                            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                                A focused SaaS, done right.
                            </h2>
                            <p className="mt-3 text-slate-400">
                                Clean architecture, real validation, multi-tenancy that actually
                                works, and a UI that doesn't feel like a hackathon. Every detail
                                chosen on purpose.
                            </p>
                            <div className="mt-6 flex items-center gap-4 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1.5">
                                    <Shield className="h-3.5 w-3.5" />
                                    Tenant-isolated
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Zap className="h-3.5 w-3.5" />
                                    Inertia-fast
                                </span>
                            </div>
                        </div>
                        <ul className="space-y-3 lg:col-span-3">
                            {HIGHLIGHTS.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-4 text-sm transition hover:border-white/10"
                                >
                                    <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    <span className="text-slate-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative z-10 border-t border-white/5">
                    <div className="mx-auto max-w-4xl px-6 py-20 text-center">
                        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                            Take it for a spin.
                        </h2>
                        <p className="mx-auto mt-3 max-w-xl text-slate-400">
                            One click into a fully seeded workspace. Poke around, break things —
                            it resets every day.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => router.post('/demo-login')}
                                className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-500/50"
                            >
                                Launch demo workspace
                                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                            </button>
                            {!auth.user && (
                                <Link
                                    href="/register"
                                    className="rounded-md border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur transition hover:bg-white/10"
                                >
                                    Create account
                                </Link>
                            )}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/5">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500">
                                <Sparkles className="h-3 w-3 text-white" />
                            </div>
                            <span>FreelanceHub · A portfolio project</span>
                        </div>
                        <div className="flex items-center gap-5">
                            <Link
                                href="/login"
                                className="transition hover:text-slate-200"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="transition hover:text-slate-200"
                            >
                                Sign up
                            </Link>
                            <span className="inline-flex items-center gap-1.5">
                                <Code2 className="h-3.5 w-3.5" />
                                Open source
                            </span>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
