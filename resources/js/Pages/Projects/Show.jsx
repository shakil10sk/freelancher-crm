import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, FilePlus2 } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import StatusBadge from '@/Components/StatusBadge';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ProjectsShow({ project }) {
    const [confirmOpen, setConfirmOpen] = useState(false);

    return (
        <AuthenticatedLayout>
            <Head title={project.name} />

            <PageHeader
                title={project.name}
                description={
                    <>
                        Client:{' '}
                        <Link href={`/clients/${project.client.id}`} className="hover:underline">
                            {project.client.name}
                        </Link>
                    </>
                }
            >
                <Button variant="outline" asChild>
                    <Link href={`/invoices/create?project_id=${project.id}`}>
                        <FilePlus2 className="h-4 w-4" /> New Invoice
                    </Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href={`/projects/${project.id}/edit`}>
                        <Pencil className="h-4 w-4" /> Edit
                    </Link>
                </Button>
                <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
                    <Trash2 className="h-4 w-4" /> Delete
                </Button>
            </PageHeader>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <Detail label="Status" value={<StatusBadge status={project.status} />} />
                        <Detail label="Budget" value={project.budget ? formatCurrency(project.budget) : '—'} />
                        <Detail label="Start" value={project.start_date ? formatDate(project.start_date) : '—'} />
                        <Detail label="End" value={project.end_date ? formatDate(project.end_date) : '—'} />
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg">Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="whitespace-pre-line text-sm text-muted-foreground">
                            {project.description || 'No description.'}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="mt-6">
                <h2 className="mb-3 text-lg font-semibold">Invoices ({project.invoices.length})</h2>
                <div className="rounded-lg border bg-card">
                    {project.invoices.length === 0 ? (
                        <div className="p-8 text-center text-sm text-muted-foreground">
                            No invoices linked to this project yet.
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Invoice #</TableHead>
                                    <TableHead>Issue Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {project.invoices.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-medium">
                                            <Link href={`/invoices/${inv.id}`} className="hover:underline">
                                                {inv.invoice_number}
                                            </Link>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {formatDate(inv.issue_date)}
                                        </TableCell>
                                        <TableCell>{formatCurrency(inv.amount)}</TableCell>
                                        <TableCell>
                                            <StatusBadge status={inv.status} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete this project?"
                description={
                    project.invoices.length
                        ? 'This project has invoices and cannot be deleted.'
                        : 'This will permanently delete the project.'
                }
                confirmLabel="Delete"
                onConfirm={() =>
                    router.delete(`/projects/${project.id}`, { onFinish: () => setConfirmOpen(false) })
                }
            />
        </AuthenticatedLayout>
    );
}

function Detail({ label, value }) {
    return (
        <div className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    );
}
