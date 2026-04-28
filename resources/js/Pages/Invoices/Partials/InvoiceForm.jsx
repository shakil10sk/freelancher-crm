import { useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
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
import { formatCurrency } from '@/lib/utils';

function FieldError({ message }) {
    return message ? <p className="mt-1 text-sm text-destructive">{message}</p> : null;
}

export default function InvoiceForm({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    statusOptions,
    clients,
    projects,
    submitLabel,
    cancelHref = '/invoices',
}) {
    const filteredProjects = useMemo(() => {
        if (!data.client_id) return [];
        return projects.filter((p) => String(p.client_id) === String(data.client_id));
    }, [projects, data.client_id]);

    const total = useMemo(
        () =>
            data.items.reduce((sum, item) => {
                const q = parseFloat(item.quantity) || 0;
                const r = parseFloat(item.rate) || 0;
                return sum + q * r;
            }, 0),
        [data.items]
    );

    const updateItem = (index, key, value) => {
        const items = [...data.items];
        items[index] = { ...items[index], [key]: value };
        setData('items', items);
    };

    const addItem = () => {
        setData('items', [...data.items, { description: '', quantity: '1', rate: '0' }]);
    };

    const removeItem = (index) => {
        if (data.items.length === 1) return;
        setData(
            'items',
            data.items.filter((_, i) => i !== index)
        );
    };

    const itemError = (index, key) => errors[`items.${index}.${key}`];

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-2">
                <div>
                    <Label>Client *</Label>
                    <Select
                        value={data.client_id ? String(data.client_id) : ''}
                        onValueChange={(v) => {
                            setData('client_id', v);
                            setData('project_id', '');
                        }}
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
                    <Label>Project (optional)</Label>
                    <Select
                        value={data.project_id ? String(data.project_id) : 'none'}
                        onValueChange={(v) => setData('project_id', v === 'none' ? '' : v)}
                        disabled={!data.client_id}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder={data.client_id ? 'No project' : 'Select a client first'} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">No project</SelectItem>
                            {filteredProjects.map((p) => (
                                <SelectItem key={p.id} value={String(p.id)}>
                                    {p.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FieldError message={errors.project_id} />
                </div>
                <div>
                    <Label htmlFor="issue_date">Issue Date *</Label>
                    <Input
                        id="issue_date"
                        type="date"
                        value={data.issue_date}
                        onChange={(e) => setData('issue_date', e.target.value)}
                        required
                    />
                    <FieldError message={errors.issue_date} />
                </div>
                <div>
                    <Label htmlFor="due_date">Due Date *</Label>
                    <Input
                        id="due_date"
                        type="date"
                        value={data.due_date}
                        onChange={(e) => setData('due_date', e.target.value)}
                        required
                    />
                    <FieldError message={errors.due_date} />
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
                <div>
                    <Label htmlFor="paid_date">Paid Date</Label>
                    <Input
                        id="paid_date"
                        type="date"
                        value={data.paid_date || ''}
                        onChange={(e) => setData('paid_date', e.target.value)}
                    />
                    <FieldError message={errors.paid_date} />
                </div>
            </div>

            <div className="rounded-lg border bg-card">
                <div className="border-b p-4">
                    <h3 className="font-semibold">Line Items</h3>
                </div>
                <div className="divide-y">
                    <div className="grid grid-cols-12 gap-2 px-4 py-2 text-xs font-medium uppercase text-muted-foreground">
                        <div className="col-span-6">Description</div>
                        <div className="col-span-2 text-right">Qty</div>
                        <div className="col-span-2 text-right">Rate</div>
                        <div className="col-span-1 text-right">Amount</div>
                        <div className="col-span-1"></div>
                    </div>
                    {data.items.map((item, i) => {
                        const lineTotal =
                            (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0);
                        return (
                            <div key={i} className="grid grid-cols-12 gap-2 px-4 py-3">
                                <div className="col-span-6">
                                    <Input
                                        placeholder="Description"
                                        value={item.description}
                                        onChange={(e) => updateItem(i, 'description', e.target.value)}
                                    />
                                    <FieldError message={itemError(i, 'description')} />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="text-right"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(i, 'quantity', e.target.value)}
                                    />
                                    <FieldError message={itemError(i, 'quantity')} />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="text-right"
                                        value={item.rate}
                                        onChange={(e) => updateItem(i, 'rate', e.target.value)}
                                    />
                                    <FieldError message={itemError(i, 'rate')} />
                                </div>
                                <div className="col-span-1 flex items-center justify-end text-sm tabular-nums">
                                    {formatCurrency(lineTotal)}
                                </div>
                                <div className="col-span-1 flex items-center justify-end">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeItem(i)}
                                        disabled={data.items.length === 1}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="flex items-center justify-between border-t p-4">
                    <Button type="button" variant="outline" size="sm" onClick={addItem}>
                        <Plus className="h-4 w-4" /> Add Item
                    </Button>
                    <div className="text-right">
                        <div className="text-xs uppercase text-muted-foreground">Total</div>
                        <div className="text-2xl font-semibold tabular-nums">{formatCurrency(total)}</div>
                    </div>
                </div>
                {errors.items && <p className="border-t p-3 text-sm text-destructive">{errors.items}</p>}
            </div>

            <div className="rounded-lg border bg-card p-6">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                    id="notes"
                    rows={3}
                    value={data.notes}
                    onChange={(e) => setData('notes', e.target.value)}
                />
                <FieldError message={errors.notes} />
            </div>

            <div className="flex justify-end gap-2">
                <Button variant="outline" asChild>
                    <Link href={cancelHref}>Cancel</Link>
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving…' : submitLabel}
                </Button>
            </div>
        </form>
    );
}
