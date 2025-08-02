import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Usuario',
        href: '/user/1',
    },
];

interface UserProps {
    user: {
        id: number;
        name: string;
        email: string;
    };
}

export default function Show({ user }: UserProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto py-10">
                <Head title={`Usuario ${user.name}`} />
                <h1 className="mb-4 text-2xl font-bold">Detalles del Usuario</h1>
                <div className="rounded-md bg-white p-6 shadow-md">
                    <p>
                        <strong>ID:</strong> {user.id}
                    </p>
                    <p>
                        <strong>Nombre:</strong> {user.name}
                    </p>
                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
