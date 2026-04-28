import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import InvoiceForm from './Partials/InvoiceForm';

export default function InvoicesEdit({ invoice, statusOptions, clients, projects }) {
    const { data, setData, put, processing, errors } = useForm({
        client_id: String(invoice.client_id),
        project_id: invoice.project_id ? String(invoice.project_id) : '',
        status: invoice.status,
        issue_date: invoice.issue_date ? invoice.issue_date.substring(0, 10) : '',
        due_date: invoice.due_date ? invoice.due_date.substring(0, 10) : '',
        paid_date: invoice.paid_date ? invoice.paid_date.substring(0, 10) : '',
        notes: invoice.notes || '',
        items:
            invoice.items.length > 0
                ? invoice.items.map((it) => ({
                      id: it.id,
                      description: it.description,
                      quantity: String(it.quantity),
                      rate: String(it.rate),
                  }))
                : [{ description: '', quantity: '1', rate: '0' }],
    });

    const submit = (e) => {
        e.preventDefault();
        put(`/invoices/${invoice.id}`);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${invoice.invoice_number}`} />
            <PageHeader title={`Edit ${invoice.invoice_number}`} />
            <InvoiceForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                clients={clients}
                projects={projects}
                submitLabel="Save Changes"
                cancelHref={`/invoices/${invoice.id}`}
            />
        </AuthenticatedLayout>
    );
}
