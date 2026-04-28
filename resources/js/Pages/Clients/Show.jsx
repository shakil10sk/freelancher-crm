import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, Mail, Phone, MapPin, Building2 } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import StatusBadge from '@/Components/StatusBadge';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/Components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ClientsShow({ client }) {
    const [confirmOpen, setConfirmOpen] = useState(false);

    return (
        <AuthenticatedLayout>
            <Head title={client.name} />

            <PageHeader title={client.name} description={client.company || undefined}>
                <Button variant="outline" asChild>
                    <Link href={`/clients/${client.id}/edit`}>
                        <Pencil className="h-4 w-4" /> Edit
                    </Link>
                </Button>
                <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
                    <Trash2 className="h-4 w-4" /> Delete
                </Button>
            </PageHeader>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between text-lg">
                            Contact
                            <StatusBadge status={client.status} />
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        {client.company && (
                            <div className="flex items-start gap-2">
                                <Building2 className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                <div>{client.company}</div>
                            </div>
                        )}
                        {client.email && (
                            <div className="flex items-start gap-2">
                                <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                <a className="hover:underline" href={`mailto:${client.email}`}>
                                    {client.email}
                                </a>
                            </div>
                        )}
                        {client.phone && (
                            <div className="flex items-start gap-2">
                                <Phone className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                <div>{client.phone}</div>
                            </div>
                        )}
                        {client.address && (
                            <div className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                <div className="whitespace-pre-line">{client.address}</div>
                            </div>
                        )}
                        {client.notes && (
                            <div className="border-t pt-3">
                                <div className="mb-1 text-xs font-medium uppercase text-muted-foreground">
                                    Notes
                                </div>
                                <div className="whitespace-pre-line text-sm">{client.notes}</div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="lg:col-span-2">
                    <Tabs defaultValue="projects">
                        <TabsList>
                            <TabsTrigger value="projects">
                                Projects ({client.projects.length})
                            </TabsTrigger>
                            <TabsTrigger value="invoices">
                                Invoices ({client.invoices.length})
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="projects">
                            <div className="rounded-lg border bg-card">
                                {client.projects.length === 0 ? (
                                    <div className="p-8 text-center text-sm text-muted-foreground">
                                        No projects yet.
                                    </div>
                                ) : (
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Project</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Budget</TableHead>
                                                <TableHead>Dates</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {client.projects.map((p) => (
                                                <TableRow key={p.id}>
                                                    <TableCell className="font-medium">
                                                        <Link
                                                            href={`/projects/${p.id}`}
                                                            className="hover:underline"
                                                        >
                                                            {p.name}
                                                        </Link>
                                                    </TableCell>
                                                    <TableCell>
                                                        <StatusBadge status={p.status} />
                                                    </TableCell>
                                                    <TableCell>
                                                        {p.budget ? formatCurrency(p.budget) : '—'}
                                                    </TableCell>
                                                    <TableCell className="text-muted-foreground">
                                                        {formatDate(p.start_date)}
                                                        {p.end_date ? ' → ' + formatDate(p.end_date) : ''}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="invoices">
                            <div className="rounded-lg border bg-card">
                                {client.invoices.length === 0 ? (
                                    <div className="p-8 text-center text-sm text-muted-foreground">
                                        No invoices yet.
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
                                            {client.invoices.map((inv) => (
                                                <TableRow key={inv.id}>
                                                    <TableCell className="font-medium">
                                                        <Link
                                                            href={`/invoices/${inv.id}`}
                                                            className="hover:underline"
                                                        >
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
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete this client?"
                description={
                    client.invoices.length
                        ? 'This client has invoices and cannot be deleted.'
                        : 'This will permanently delete the client and all related projects.'
                }
                confirmLabel="Delete"
                onConfirm={() =>
                    router.delete(`/clients/${client.id}`, {
                        onFinish: () => setConfirmOpen(false),
                    })
                }
            />
        </AuthenticatedLayout>
    );
}
