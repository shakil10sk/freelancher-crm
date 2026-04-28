import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Users,
    Briefcase,
    FileText,
    LayoutDashboard,
    ArrowRight,
    Check,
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
    'Multi-tenant via global scope (users only ever see their own data)',
    'Laravel 11 + React + Inertia + shadcn/ui',
    'Dynamic invoice line items with live totals',
    'PDF generation via dompdf',
    'Auto-resetting demo data so the sandbox stays clean',
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
                <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                    <div className="text-xl font-bold tracking-tight">FreelanceHub</div>
                    <nav className="flex items-center gap-3">
                        {auth.user ? (
                            <Link
                                href="/dashboard"
                                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                            >
                                Go to dashboard →
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-md px-4 py-2 text-sm font-medium hover:bg-slate-100"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 sm:pt-20">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                            Portfolio project · Laravel 11 + React + Inertia
                        </span>
                        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                            A simple CRM for freelancers.
                        </h1>
                        <p className="mt-6 text-lg text-slate-600 sm:text-xl">
                            Manage clients, track projects, send invoices, and download PDFs — all
                            in one focused, multi-tenant SaaS.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => router.post('/demo-login')}
                                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-700"
                            >
                                Try the demo <ArrowRight className="h-4 w-4" />
                            </button>
                            {!auth.user && (
                                <Link
                                    href="/login"
                                    className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium hover:bg-slate-50"
                                >
                                    Log in
                                </Link>
                            )}
                            <span className="text-sm text-slate-500">
                                No signup. Realistic seed data, reset daily.
                            </span>
                        </div>
                    </div>
                </section>

                <section className="border-t bg-white">
                    <div className="mx-auto max-w-6xl px-6 py-16">
                        <h2 className="text-2xl font-semibold tracking-tight">What's inside</h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {FEATURES.map(({ icon: Icon, title, body }) => (
                                <div
                                    key={title}
                                    className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                                >
                                    <div className="mb-3 inline-flex rounded-md bg-slate-100 p-2">
                                        <Icon className="h-5 w-5 text-slate-700" />
                                    </div>
                                    <div className="text-base font-semibold">{title}</div>
                                    <p className="mt-1 text-sm text-slate-600">{body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-t">
                    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight">
                                Built to demonstrate senior fundamentals
                            </h2>
                            <p className="mt-3 text-slate-600">
                                Not a kitchen-sink demo — a focused SaaS that gets the basics
                                right: clean architecture, real validation, multi-tenancy that
                                actually works, and a UI that doesn't feel like a hackathon.
                            </p>
                        </div>
                        <ul className="space-y-3">
                            {HIGHLIGHTS.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm">
                                    <span className="mt-0.5 inline-flex rounded-full bg-emerald-100 p-1 text-emerald-700">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    <span className="text-slate-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <footer className="border-t bg-white">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center">
                        <div>FreelanceHub · A portfolio project</div>
                        <div className="flex gap-4">
                            <Link href="/login" className="hover:text-slate-900">
                                Log in
                            </Link>
                            <Link href="/register" className="hover:text-slate-900">
                                Sign up
                            </Link>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
