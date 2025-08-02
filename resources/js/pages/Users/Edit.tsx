import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Editar Usuario',
        href: '/users/1/edit',
    },
];

interface UserProps {
    user: {
        id: number;
        name: string;
        email: string;
    };
}

export default function Edit({ user }: UserProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('users.update', user.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto py-10">
                <Head title={`Editar ${user.name}`} />
                <h1 className="mb-4 text-2xl font-bold">Editar Usuario</h1>
                <form onSubmit={handleSubmit} className="rounded-md bg-white p-6 shadow-md">
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium">
                            Nombre
                        </label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1" />
                        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium">
                            Email
                        </label>
                        <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="mt-1" />
                        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                    </div>
                    <div className="flex space-x-4">
                        <Button type="submit" disabled={processing}>
                            Guardar
                        </Button>
                        <Link href={route('users.index')} className="rounded bg-gray-200 px-4 py-2">
                            Cancelar
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
