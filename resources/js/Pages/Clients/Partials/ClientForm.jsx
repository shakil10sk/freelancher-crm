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
    if (!message) return null;
    return <p className="mt-1 text-sm text-destructive">{message}</p>;
}

export default function ClientForm({ data, setData, errors, processing, onSubmit, statusOptions, submitLabel }) {
    return (
        <form onSubmit={onSubmit} className="space-y-6 rounded-lg border bg-card p-6">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <FieldError message={errors.name} />
                </div>
                <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                        id="company"
                        value={data.company}
                        onChange={(e) => setData('company', e.target.value)}
                    />
                    <FieldError message={errors.company} />
                </div>
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <FieldError message={errors.email} />
                </div>
                <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                        id="phone"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                    />
                    <FieldError message={errors.phone} />
                </div>
                <div className="sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                        id="address"
                        rows={2}
                        value={data.address}
                        onChange={(e) => setData('address', e.target.value)}
                    />
                    <FieldError message={errors.address} />
                </div>
                <div className="sm:col-span-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                        id="notes"
                        rows={3}
                        value={data.notes}
                        onChange={(e) => setData('notes', e.target.value)}
                    />
                    <FieldError message={errors.notes} />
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
            </div>

            <div className="flex justify-end gap-2 border-t pt-4">
                <Button variant="outline" asChild>
                    <Link href="/clients">Cancel</Link>
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving…' : submitLabel}
                </Button>
            </div>
        </form>
    );
}
