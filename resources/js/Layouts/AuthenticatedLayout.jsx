import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
    LayoutDashboard,
    Users,
    Briefcase,
    FileText,
    Settings,
    LogOut,
    Menu,
    X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ApplicationLogo from '@/Components/ApplicationLogo';

const NAV_ITEMS = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, match: 'dashboard' },
    { label: 'Clients', href: '/clients', icon: Users, match: 'clients' },
    { label: 'Projects', href: '/projects', icon: Briefcase, match: 'projects' },
    { label: 'Invoices', href: '/invoices', icon: FileText, match: 'invoices' },
    { label: 'Settings', href: '/profile', icon: Settings, match: 'profile' },
];

function isActive(currentUrl, match) {
    return currentUrl === '/' + match || currentUrl.startsWith('/' + match);
}

export default function AuthenticatedLayout({ children }) {
    const page = usePage();
    const user = page.props.auth.user;
    const flash = page.props.flash || {};
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (flash.success) toast.success(flash.success);
        if (flash.error) toast.error(flash.error);
        if (flash.info) toast.info(flash.info);
    }, [flash.success, flash.error, flash.info]);

    const currentUrl = page.url.split('?')[0];

    return (
        <div className="min-h-screen bg-muted/30">
            {/* Mobile top bar */}
            <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background px-4 md:hidden">
                <Link href="/dashboard" className="inline-flex items-center gap-2 font-semibold">
                    <ApplicationLogo className="scale-75" />
                    <span>FreelanceHub</span>
                </Link>
                <button
                    onClick={() => setMobileOpen((s) => !s)}
                    className="rounded-md p-2 hover:bg-accent"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </header>

            <div className="md:flex">
                {/* Sidebar */}
                <aside
                    className={cn(
                        'fixed inset-y-0 left-0 z-20 w-64 transform border-r bg-background transition-transform md:static md:translate-x-0',
                        mobileOpen ? 'translate-x-0' : '-translate-x-full'
                    )}
                >
                    <div className="flex h-16 items-center border-b px-6">
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-2 text-lg font-bold tracking-tight"
                        >
                            <ApplicationLogo />
                            <span>FreelanceHub</span>
                        </Link>
                    </div>
                    <nav className="flex flex-col gap-1 p-4">
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(currentUrl, item.match);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={cn(
                                        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                        active
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <div className="absolute inset-x-0 bottom-0 border-t p-4">
                        <div className="mb-2 px-1 text-sm">
                            <div className="font-medium leading-tight">{user.name}</div>
                            <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                        </div>
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        >
                            <LogOut className="h-4 w-4" /> Log out
                        </button>
                    </div>
                </aside>

                {/* Mobile backdrop */}
                {mobileOpen && (
                    <div
                        className="fixed inset-0 z-10 bg-black/40 md:hidden"
                        onClick={() => setMobileOpen(false)}
                    />
                )}

                {/* Main */}
                <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">{children}</div>
                </main>
            </div>
        </div>
    );
}
