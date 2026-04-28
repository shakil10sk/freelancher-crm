import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, Download, Send, CheckCircle2 } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import StatusBadge from '@/Components/StatusBadge';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { Button } from '@/Components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function InvoicesShow({ invoice }) {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const user = invoice.user;

    return (
        <AuthenticatedLayout>
            <Head title={invoice.invoice_number} />

            <PageHeader title={invoice.invoice_number}>
                <Button variant="outline" asChild>
                    <a href={`/invoices/${invoice.id}/pdf`}>
                        <Download className="h-4 w-4" /> Download PDF
                    </a>
                </Button>
                {invoice.status === 'draft' && (
                    <Button
                        variant="outline"
                        onClick={() => router.post(`/invoices/${invoice.id}/mark-sent`)}
                    >
                        <Send className="h-4 w-4" /> Mark as Sent
                    </Button>
                )}
                {(invoice.status === 'sent' || invoice.status === 'overdue') && (
                    <Button onClick={() => router.post(`/invoices/${invoice.id}/mark-paid`)}>
                        <CheckCircle2 className="h-4 w-4" /> Mark as Paid
                    </Button>
                )}
                <Button variant="outline" asChild>
                    <Link href={`/invoices/${invoice.id}/edit`}>
                        <Pencil className="h-4 w-4" /> Edit
                    </Link>
                </Button>
                <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </PageHeader>

            <div className="rounded-lg border bg-card p-8 print:border-0">
                {/* Header */}
                <div className="mb-8 flex items-start justify-between border-b pb-6">
                    <div>
                        <div className="text-lg font-semibold">
                            {user.company_name || user.name}
                        </div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                    <div className="text-right">
                        <h1 className="text-3xl font-bold tracking-wide">INVOICE</h1>
                        <div className="mt-1 text-sm text-muted-foreground">
                            {invoice.invoice_number}
                        </div>
                        <div className="mt-2">
                            <StatusBadge status={invoice.status} />
                        </div>
                    </div>
                </div>

                <div className="mb-8 grid gap-6 sm:grid-cols-3">
                    <div>
                        <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                            Bill To
                        </div>
                        <div className="rounded-md bg-muted/40 p-3 text-sm">
                            <div className="font-semibold">{invoice.client.name}</div>
                            {invoice.client.company && <div>{invoice.client.company}</div>}
                            {invoice.client.email && (
                                <div className="text-muted-foreground">{invoice.client.email}</div>
                            )}
                            {invoice.client.address && (
                                <div className="mt-1 whitespace-pre-line text-muted-foreground">
                                    {invoice.client.address}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="text-sm">
                        <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                            Issue Date
                        </div>
                        <div>{formatDate(invoice.issue_date)}</div>
                        <div className="mt-3 mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                            Due Date
                        </div>
                        <div>{formatDate(invoice.due_date)}</div>
                    </div>
                    <div className="text-sm">
                        {invoice.project && (
                            <>
                                <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                                    Project
                                </div>
                                <div>{invoice.project.name}</div>
                            </>
                        )}
                        {invoice.paid_date && (
                            <>
                                <div className="mt-3 mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                                    Paid On
                                </div>
                                <div>{formatDate(invoice.paid_date)}</div>
                            </>
                        )}
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Qty</TableHead>
                            <TableHead className="text-right">Rate</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoice.items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>{item.description}</TableCell>
                                <TableCell className="text-right tabular-nums">
                                    {parseFloat(item.quantity)}
                                </TableCell>
                                <TableCell className="text-right tabular-nums">
                                    {formatCurrency(item.rate)}
                                </TableCell>
                                <TableCell className="text-right tabular-nums">
                                    {formatCurrency(item.amount)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className="mt-6 flex justify-end">
                    <div className="w-full max-w-xs">
                        <div className="flex justify-between border-t-2 border-foreground pt-3">
                            <span className="text-lg font-semibold">Total</span>
                            <span className="text-lg font-semibold tabular-nums">
                                {formatCurrency(invoice.amount)}
                            </span>
                        </div>
                    </div>
                </div>

                {invoice.notes && (
                    <div className="mt-10 border-t pt-4 text-sm text-muted-foreground">
                        <div className="mb-1 font-semibold text-foreground">Notes</div>
                        <div className="whitespace-pre-line">{invoice.notes}</div>
                    </div>
                )}
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete this invoice?"
                description="This action cannot be undone."
                confirmLabel="Delete"
                onConfirm={() =>
                    router.delete(`/invoices/${invoice.id}`, { onFinish: () => setConfirmOpen(false) })
                }
            />
        </AuthenticatedLayout>
    );
}
