import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Briefcase, MoreHorizontal, Search } from 'lucide-react';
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
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ProjectsIndex({ projects, filters, statusOptions, clients }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [clientId, setClientId] = useState(filters.client_id || 'all');
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        const handle = setTimeout(() => {
            const params = {};
            if (search) params.search = search;
            if (status && status !== 'all') params.status = status;
            if (clientId && clientId !== 'all') params.client_id = clientId;
            router.get('/projects', params, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(handle);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, status, clientId]);

    return (
        <AuthenticatedLayout>
            <Head title="Projects" />

            <PageHeader title="Projects" description="Engagements you're working on.">
                <Button asChild>
                    <Link href="/projects/create">
                        <Plus className="h-4 w-4" /> New Project
                    </Link>
                </Button>
            </PageHeader>

            <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search projects"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="sm:w-44">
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
                <Select value={clientId} onValueChange={setClientId}>
                    <SelectTrigger className="sm:w-52">
                        <SelectValue placeholder="All clients" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All clients</SelectItem>
                        {clients.map((c) => (
                            <SelectItem key={c.id} value={String(c.id)}>
                                {c.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {projects.data.length === 0 ? (
                <EmptyState
                    icon={Briefcase}
                    title="No projects yet"
                    description="Create your first project to start tracking work."
                    action={
                        <Button asChild>
                            <Link href="/projects/create">
                                <Plus className="h-4 w-4" /> New project
                            </Link>
                        </Button>
                    }
                />
            ) : (
                <div className="rounded-lg border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Project</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Budget</TableHead>
                                <TableHead>Dates</TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projects.data.map((p) => (
                                <TableRow key={p.id}>
                                    <TableCell className="font-medium">
                                        <Link href={`/projects/${p.id}`} className="hover:underline">
                                            {p.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {p.client?.name}
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge status={p.status} />
                                    </TableCell>
                                    <TableCell>{p.budget ? formatCurrency(p.budget) : '—'}</TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {p.start_date ? formatDate(p.start_date) : '—'}
                                        {p.end_date ? ' → ' + formatDate(p.end_date) : ''}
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
                                                    <Link href={`/projects/${p.id}`}>View</Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem asChild>
                                                    <Link href={`/projects/${p.id}/edit`}>Edit</Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive"
                                                    onSelect={() => setDeleteId(p.id)}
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

            <Pagination links={projects.links} />

            <ConfirmDialog
                open={deleteId !== null}
                onOpenChange={(open) => !open && setDeleteId(null)}
                title="Delete this project?"
                description="Projects with invoices cannot be deleted."
                confirmLabel="Delete"
                onConfirm={() =>
                    router.delete(`/projects/${deleteId}`, { onFinish: () => setDeleteId(null) })
                }
            />
        </AuthenticatedLayout>
    );
}
