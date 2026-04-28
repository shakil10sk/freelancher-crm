import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import ProjectForm from './Partials/ProjectForm';

export default function ProjectsCreate({ statusOptions, clients, preselectedClientId }) {
    const { data, setData, post, processing, errors } = useForm({
        client_id: preselectedClientId ? String(preselectedClientId) : '',
        name: '',
        description: '',
        status: 'planning',
        start_date: '',
        end_date: '',
        budget: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/projects');
    };

    return (
        <AuthenticatedLayout>
            <Head title="New Project" />
            <PageHeader title="New Project" />
            <ProjectForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                clients={clients}
                submitLabel="Create Project"
            />
        </AuthenticatedLayout>
    );
}
