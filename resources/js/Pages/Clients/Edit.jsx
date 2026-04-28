import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import ClientForm from './Partials/ClientForm';

export default function ClientsEdit({ client, statusOptions }) {
    const { data, setData, put, processing, errors } = useForm({
        name: client.name || '',
        company: client.company || '',
        email: client.email || '',
        phone: client.phone || '',
        address: client.address || '',
        notes: client.notes || '',
        status: client.status || 'active',
    });

    const submit = (e) => {
        e.preventDefault();
        put(`/clients/${client.id}`);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${client.name}`} />
            <PageHeader title={`Edit ${client.name}`} />
            <ClientForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                submitLabel="Save Changes"
            />
        </AuthenticatedLayout>
    );
}
