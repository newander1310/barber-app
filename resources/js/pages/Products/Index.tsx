// resources/js/Pages/Products/Index.tsx
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { DataTable } from '@/components/data-table'; // Asumiendo que DataTable es un componente Shadcn UI genérico
import { Button } from '@/components/ui/button';
import { columns } from '@/pages/Products/columns'; // Importa las columnas
import { Product } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Productos',
        href: '/products', // Ruta base para productos
    },
];

interface ProductsPageProps {
    products: {
        // La prop ahora es 'products'
        data: Product[]; // El array de productos
        links: Array<{ url: string | null; label: string; active: boolean }>;
        // Agrega aquí otras propiedades de paginación si las usas (ej. current_page, last_page, total, etc.)
    };
}

export default function Index({ products }: ProductsPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Productos" />
            <div className="container mx-auto mt-5 flex justify-end">
                <Link href={route('products.create')}>
                    {' '}
                    {/* Ruta para crear un nuevo producto */}
                    <Button variant="default">Crear Producto</Button>
                </Link>
            </div>
            <div className="container mx-auto py-5">
                {/* Pasa las columnas de productos y los datos de productos */}
                <DataTable columns={columns} data={products.data} pagination={products} />
            </div>
        </AppLayout>
    );
}
