import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Users, MoreHorizontal, Search } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import Pagination from '@/Components/Pagination';
import ConfirmDialog from '@/Components/ConfirmDialog';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';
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

export default function ClientsIndex({ clients, filters, statusOptions }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        const handle = setTimeout(() => {
            const params = {};
            if (search) params.search = search;
            if (status && status !== 'all') params.status = status;
            router.get('/clients', params, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(handle);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, status]);

    const handleDelete = () => {
        if (!deleteId) return;
        router.delete(`/clients/${deleteId}`, {
            onFinish: () => setDeleteId(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Clients" />

            <PageHeader title="Clients" description="People and companies you work with.">
                <Button asChild>
                    <Link href="/clients/create">
                        <Plus className="h-4 w-4" /> Add Client
                    </Link>
                </Button>
            </PageHeader>

            <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search by name, email, or company"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="sm:w-48">
                        <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        {statusOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {clients.data.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="No clients yet"
                    description="Add your first client to start tracking projects and invoices."
                    action={
                        <Button asChild>
                            <Link href="/clients/create">
                                <Plus className="h-4 w-4" /> Add your first client
                            </Link>
                        </Button>
                    }
                />
            ) : (
                <div className="rounded-lg border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Company</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clients.data.map((client) => (
                                <TableRow key={client.id}>
                                    <TableCell className="font-medium">
                                        <Link
                                            href={`/clients/${client.id}`}
                                            className="hover:underline"
                                        >
                                            {client.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {client.company || '—'}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {client.email || '—'}
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge status={client.status} />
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
                                                    <Link href={`/clients/${client.id}`}>
                                                        View
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem asChild>
                                                    <Link href={`/clients/${client.id}/edit`}>
                                                        Edit
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive"
                                                    onSelect={() => setDeleteId(client.id)}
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

            <Pagination links={clients.links} />

            <ConfirmDialog
                open={deleteId !== null}
                onOpenChange={(open) => !open && setDeleteId(null)}
                title="Delete this client?"
                description="This cannot be undone. Clients with invoices cannot be deleted."
                confirmLabel="Delete"
                onConfirm={handleDelete}
            />
        </AuthenticatedLayout>
    );
}
