// resources/js/Pages/Orders/Index.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { DataTable } from '@/components/data-table'; // Asumiendo DataTable es genérico
import { Button } from '@/components/ui/button';
import { columns, Order } from '@/pages/Orders/columns'; // Importa las columnas y el tipo Order
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pedidos',
        href: '/orders', // Ruta base para pedidos
    },
];

interface OrdersPageProps {
    orders: {
        // La prop ahora es 'orders'
        data: Order[]; // El array de pedidos
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
}

export default function Index({ orders }: OrdersPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pedidos" />
            <div className="container mx-auto mt-5 flex justify-end">
                <Link href={route('orders.create')}>
                    {' '}
                    {/* Ruta para crear un nuevo pedido */}
                    <Button variant="default">
                        <Plus className="mr-2 h-4 w-4" />
                        Crear Pedido
                    </Button>
                </Link>
            </div>
            <div className="container mx-auto py-5">
                {/* Pasa las columnas de pedidos y los datos de pedidos */}
                <DataTable columns={columns} data={orders.data} pagination={orders} />
            </div>
        </AppLayout>
    );
}
