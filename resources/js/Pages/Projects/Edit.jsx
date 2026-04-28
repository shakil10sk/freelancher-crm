import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/PageHeader';
import ProjectForm from './Partials/ProjectForm';

export default function ProjectsEdit({ project, statusOptions, clients }) {
    const { data, setData, put, processing, errors } = useForm({
        client_id: String(project.client_id),
        name: project.name || '',
        description: project.description || '',
        status: project.status || 'planning',
        start_date: project.start_date ? project.start_date.substring(0, 10) : '',
        end_date: project.end_date ? project.end_date.substring(0, 10) : '',
        budget: project.budget ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(`/projects/${project.id}`);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit ${project.name}`} />
            <PageHeader title={`Edit ${project.name}`} />
            <ProjectForm
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                clients={clients}
                submitLabel="Save Changes"
            />
        </AuthenticatedLayout>
    );
}
