// resources/js/Pages/Services/Index.tsx
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { DataTable } from '@/components/data-table'; // Asumiendo que DataTable es un componente Shadcn UI genérico
import { Button } from '@/components/ui/button';
import { columns } from '@/pages/Services/columns'; // Importa las columnas
import { Service } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Servicios',
        href: '/services', // Ruta base para servicios
    },
];

interface ServicesPageProps {
    services: {
        // La prop ahora es 'services'
        data: Service[]; // El array de servicios
        links: Array<{ url: string | null; label: string; active: boolean }>;
        // Agrega aquí otras propiedades de paginación si las usas
    };
}

export default function Index({ services }: ServicesPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Servicios" />
            <div className="container mx-auto mt-5 flex justify-end">
                <Link href={route('services.create')}>
                    {' '}
                    {/* Ruta para crear un nuevo servicio */}
                    <Button variant="default">Crear Servicio</Button>
                </Link>
            </div>
            <div className="container mx-auto py-5">
                {/* Pasa las columnas de servicios y los datos de servicios */}
                <DataTable columns={columns} data={services.data} pagination={services} />
            </div>
        </AppLayout>
    );
}
