import { Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Components/ui/select';

function FieldError({ message }) {
    return message ? <p className="mt-1 text-sm text-destructive">{message}</p> : null;
}

export default function ProjectForm({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    statusOptions,
    clients,
    submitLabel,
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-6 rounded-lg border bg-card p-6">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label>Client *</Label>
                    <Select
                        value={data.client_id ? String(data.client_id) : ''}
                        onValueChange={(v) => setData('client_id', v)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select a client" />
                        </SelectTrigger>
                        <SelectContent>
                            {clients.map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {c.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FieldError message={errors.client_id} />
                </div>
                <div>
                    <Label>Status *</Label>
                    <Select value={data.status} onValueChange={(v) => setData('status', v)}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {statusOptions.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                    {opt.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FieldError message={errors.status} />
                </div>
                <div className="sm:col-span-2">
                    <Label htmlFor="name">Project Name *</Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <FieldError message={errors.name} />
                </div>
                <div className="sm:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                        id="description"
                        rows={4}
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                    />
                    <FieldError message={errors.description} />
                </div>
                <div>
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input
                        id="start_date"
                        type="date"
                        value={data.start_date || ''}
                        onChange={(e) => setData('start_date', e.target.value)}
                    />
                    <FieldError message={errors.start_date} />
                </div>
                <div>
                    <Label htmlFor="end_date">End Date</Label>
                    <Input
                        id="end_date"
                        type="date"
                        value={data.end_date || ''}
                        onChange={(e) => setData('end_date', e.target.value)}
                    />
                    <FieldError message={errors.end_date} />
                </div>
                <div>
                    <Label htmlFor="budget">Budget</Label>
                    <Input
                        id="budget"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.budget || ''}
                        onChange={(e) => setData('budget', e.target.value)}
                    />
                    <FieldError message={errors.budget} />
                </div>
            </div>

            <div className="flex justify-end gap-2 border-t pt-4">
                <Button variant="outline" asChild>
                    <Link href="/projects">Cancel</Link>
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving…' : submitLabel}
                </Button>
            </div>
        </form>
    );
}
