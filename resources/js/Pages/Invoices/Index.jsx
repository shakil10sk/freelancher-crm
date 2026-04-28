import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, FileText, MoreHorizontal, DollarSign, Clock, AlertTriangle } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import Pagination from '@/Components/Pagination';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/Components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/Components/ui/dropdown-menu';
import { formatCurrency, formatDate, cn } from '@/lib/utils';

function StatCard({ icon: Icon, label, value, accent }) {
    return (
        <Card>
            <CardContent className="flex items-center gap-4 p-5">
                <div className={cn('rounded-full p-3', accent)}>
                    <Icon className="h-5 w-5" />
                </div>
                <div>
                    <div className="text-xs uppercase text-muted-foreground">{label}</div>
                    <div className="text-xl font-semibold tabular-nums">{value}</div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function InvoicesIndex({ invoices, filters, statusOptions, totals }) {
    const [deleteId, setDeleteId] = useState(null);
    const currentTab = filters.status || 'all';

    const goToTab = (value) => {
        const params = {};
        if (value !== 'all') params.status = value;
        router.get('/invoices', params, { preserveState: true, replace: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Invoices" />

            <PageHeader title="Invoices" description="Track what you've billed and what's owed.">
                <Button asChild>
                    <Link href="/invoices/create">
                        <Plus className="h-4 w-4" /> New Invoice
                    </Link>
                </Button>
            </PageHeader>

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <StatCard
                    icon={DollarSign}
                    label="Total Revenue"
                    value={formatCurrency(totals.revenue)}
                    accent="bg-green-100 text-green-700"
                />
                <StatCard
                    icon={Clock}
                    label="Outstanding"
                    value={formatCurrency(totals.outstanding)}
                    accent="bg-yellow-100 text-yellow-700"
                />
                <StatCard
                    icon={AlertTriangle}
                    label="Overdue"
                    value={totals.overdue_count}
                    accent="bg-red-100 text-red-700"
                />
            </div>

            <Tabs value={currentTab} onValueChange={goToTab} className="mb-4">
                <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    {statusOptions.map((opt) => (
                        <TabsTrigger key={opt.value} value={opt.value}>
                            {opt.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>

            {invoices.data.length === 0 ? (
                <EmptyState
                    icon={FileText}
                    title="No invoices yet"
                    description="Create your first invoice to start getting paid."
                    action={
                        <Button asChild>
                            <Link href="/invoices/create">
                                <Plus className="h-4 w-4" /> New invoice
                            </Link>
                        </Button>
                    }
                />
            ) : (
                <div className="rounded-lg border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice #</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Issue Date</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.data.map((inv) => (
                                <TableRow key={inv.id}>
                                    <TableCell className="font-medium">
                                        <Link href={`/invoices/${inv.id}`} className="hover:underline">
                                            {inv.invoice_number}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {inv.client?.name}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {formatDate(inv.issue_date)}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {formatDate(inv.due_date)}
                                    </TableCell>
                                    <TableCell className="tabular-nums">
                                        {formatCurrency(inv.amount)}
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge status={inv.status} />
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem asChild>
                                                    <Link href={`/invoices/${inv.id}`}>View</Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem asChild>
                                                    <Link href={`/invoices/${inv.id}/edit`}>Edit</Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem asChild>
                                                    <a href={`/invoices/${inv.id}/pdf`}>Download PDF</a>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive"
                                                    onSelect={() => setDeleteId(inv.id)}
                                                >
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            <Pagination links={invoices.links} />

            <ConfirmDialog
                open={deleteId !== null}
                onOpenChange={(open) => !open && setDeleteId(null)}
                title="Delete this invoice?"
                description="This will permanently delete the invoice and its line items."
                confirmLabel="Delete"
                onConfirm={() =>
                    router.delete(`/invoices/${deleteId}`, { onFinish: () => setDeleteId(null) })
                }
            />
        </AuthenticatedLayout>
    );
}
