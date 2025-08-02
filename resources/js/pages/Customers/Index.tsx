// resources/js/Pages/Customers/Index.tsx
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { DataTable } from '@/components/data-table'; // Asumiendo que DataTable es un componente Shadcn UI genérico
import { Button } from '@/components/ui/button';
import { columns, Customer } from '@/pages/Customers/columns'; // Importa las columnas y el tipo Customer

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Clientes',
        href: '/customers',
    },
];

interface CustomersPageProps {
    customers: {
        // La prop ahora es 'customers'
        data: Customer[]; // El array de clientes
        links: Array<{ url: string | null; label: string; active: boolean }>;
        // Agrega aquí otras propiedades de paginación si las usas
    };
}

export default function Index({ customers }: CustomersPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Clientes" />
            <div className="container mx-auto mt-5 flex justify-end">
                <Link href={route('customers.create')}>
                    {' '}
                    {/* Ruta para crear un nuevo cliente */}
                    <Button variant="default">Crear Cliente</Button>
                </Link>
            </div>
            <div className="container mx-auto py-5">
                {/* Pasa las columnas de clientes y los datos de clientes */}
                <DataTable columns={columns} data={customers.data} pagination={customers} />
            </div>
        </AppLayout>
    );
}
