import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import InvoiceForm from './Partials/InvoiceForm';

const today = () => new Date().toISOString().substring(0, 10);
const inDays = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().substring(0, 10);
};

export default function InvoicesCreate({
    statusOptions,
    clients,
    projects,
    preselectedClientId,
    preselectedProjectId,
    nextInvoiceNumber,
}) {
    const { data, setData, post, processing, errors } = useForm({
        client_id: preselectedClientId ? String(preselectedClientId) : '',
        project_id: preselectedProjectId ? String(preselectedProjectId) : '',
        status: 'draft',
        issue_date: today(),
        due_date: inDays(30),
        paid_date: '',
        notes: '',
        items: [{ description: '', quantity: '1', rate: '0' }],
    });

    const submit = (e) => {
        e.preventDefault();
        post('/invoices');
    };

    return (
        <AuthenticatedLayout>
            <Head title="New Invoice" />
            <PageHeader
                title="New Invoice"
                description={`Will be assigned ${nextInvoiceNumber} when saved.`}
            />
            <InvoiceForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                clients={clients}
                projects={projects}
                submitLabel="Create Invoice"
            />
        </AuthenticatedLayout>
    );
}
