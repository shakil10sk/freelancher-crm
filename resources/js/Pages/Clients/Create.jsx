import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import ClientForm from './Partials/ClientForm';

export default function ClientsCreate({ statusOptions }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        address: '',
        notes: '',
        status: 'active',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/clients');
    };

    return (
        <AuthenticatedLayout>
            <Head title="New Client" />
            <PageHeader title="New Client" description="Add a new client to your CRM." />
            <ClientForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                submitLabel="Create Client"
            />
        </AuthenticatedLayout>
    );
}
