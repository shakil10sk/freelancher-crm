import { Head, Link } from '@inertiajs/react';
import { lazy, Suspense } from 'react';
import { DollarSign, Clock, Briefcase, Users } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import StatusBadge from '@/Components/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import { formatCurrency, formatDate, cn } from '@/lib/utils';

const Chart = lazy(() => import('react-apexcharts'));

function StatCard({ icon: Icon, label, value, accent }) {
    return (
        <Card>
            <CardContent className="flex items-center gap-4 p-5">
                <div className={cn('rounded-full p-3', accent)}>
                    <Icon className="h-5 w-5" />
                </div>
                <div>
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
                    <div className="text-2xl font-semibold tabular-nums">{value}</div>
                </div>
            </CardContent>
        </Card>
    );
}

function daysUntil(dateStr) {
    if (!dateStr) return null;
    const ms = new Date(dateStr).getTime() - Date.now();
    return Math.max(0, Math.ceil(ms / 86400000));
}

export default function Dashboard({
    stats,
    monthlyRevenue,
    projectStatusBreakdown,
    recentInvoices,
    upcomingDeadlines,
}) {
    const revenueOptions = {
        chart: { toolbar: { show: false }, sparkline: { enabled: false } },
        stroke: { curve: 'smooth', width: 3 },
        colors: ['#10b981'],
        dataLabels: { enabled: false },
        grid: { borderColor: '#e5e7eb', strokeDashArray: 3 },
        xaxis: {
            categories: monthlyRevenue.map((m) => m.month),
            labels: { style: { colors: '#6b7280' } },
        },
        yaxis: {
            labels: {
                style: { colors: '#6b7280' },
                formatter: (v) => '$' + Math.round(v).toLocaleString(),
            },
        },
        tooltip: { y: { formatter: (v) => formatCurrency(v) } },
    };
    const revenueSeries = [{ name: 'Revenue', data: monthlyRevenue.map((m) => m.total) }];

    const donutLabels = projectStatusBreakdown.map((s) => s.label);
    const donutSeries = projectStatusBreakdown.map((s) => s.count);
    const donutOptions = {
        chart: { toolbar: { show: false } },
        labels: donutLabels,
        colors: ['#94a3b8', '#3b82f6', '#10b981', '#f59e0b'],
        legend: { position: 'bottom' },
        dataLabels: { enabled: false },
        plotOptions: {
            pie: {
                donut: { size: '65%' },
            },
        },
        tooltip: { y: { formatter: (v) => `${v} project${v === 1 ? '' : 's'}` } },
    };

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <PageHeader title="Dashboard" description="Your business at a glance." />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    icon={DollarSign}
                    label="Total Revenue"
                    value={formatCurrency(stats.totalRevenue)}
                    accent="bg-green-100 text-green-700"
                />
                <StatCard
                    icon={Clock}
                    label="Outstanding"
                    value={formatCurrency(stats.outstanding)}
                    accent="bg-yellow-100 text-yellow-700"
                />
                <StatCard
                    icon={Briefcase}
                    label="Active Projects"
                    value={stats.activeProjects}
                    accent="bg-blue-100 text-blue-700"
                />
                <StatCard
                    icon={Users}
                    label="Active Clients"
                    value={stats.activeClients}
                    accent="bg-purple-100 text-purple-700"
                />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base">Revenue (last 6 months)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Suspense fallback={<div className="h-[300px]" />}>
                            <Chart
                                options={revenueOptions}
                                series={revenueSeries}
                                type="area"
                                height={300}
                            />
                        </Suspense>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Project Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {donutSeries.reduce((a, b) => a + b, 0) === 0 ? (
                            <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                                No projects yet.
                            </div>
                        ) : (
                            <Suspense fallback={<div className="h-[300px]" />}>
                                <Chart
                                    options={donutOptions}
                                    series={donutSeries}
                                    type="donut"
                                    height={300}
                                />
                            </Suspense>
                        )}
                    </CardContent>
                </Card>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Recent Invoices</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {recentInvoices.length === 0 ? (
                            <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                                No invoices yet.
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Client</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentInvoices.map((inv) => (
                                        <TableRow key={inv.id}>
                                            <TableCell>
                                                <Link
                                                    href={`/invoices/${inv.id}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {inv.client?.name}
                                                </Link>
                                                <div className="text-xs text-muted-foreground">
                                                    {inv.invoice_number}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {formatDate(inv.issue_date)}
                                            </TableCell>
                                            <TableCell className="tabular-nums">
                                                {formatCurrency(inv.amount)}
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge status={inv.status} />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {upcomingDeadlines.length === 0 ? (
                            <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                                Nothing due in the next 14 days.
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Project</TableHead>
                                        <TableHead>Client</TableHead>
                                        <TableHead className="text-right">Due In</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {upcomingDeadlines.map((p) => {
                                        const days = daysUntil(p.end_date);
                                        return (
                                            <TableRow key={p.id}>
                                                <TableCell>
                                                    <Link
                                                        href={`/projects/${p.id}`}
                                                        className="font-medium hover:underline"
                                                    >
                                                        {p.name}
                                                    </Link>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {p.client?.name}
                                                </TableCell>
                                                <TableCell className="text-right tabular-nums">
                                                    {days === 0
                                                        ? 'Today'
                                                        : `${days} day${days === 1 ? '' : 's'}`}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
