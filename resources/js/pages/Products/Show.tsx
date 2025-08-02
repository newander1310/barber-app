// resources/js/Pages/Products/Show.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Product } from '@/pages/Products/columns'; // Reutilizamos el tipo Product
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Trash2 } from 'lucide-react';

interface ShowProductPageProps {
    product: Product;
}

export default function ShowProduct({ product }: ShowProductPageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Productos',
            href: '/products',
        },
        {
            title: product.name,
            href: `/products/${product.id}`,
        },
    ];

    // Formatea el precio a moneda local (soles peruanos)
    const formattedPrice = new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(product.price);

    // Lógica para la eliminación
    const handleDelete = () => {
        router.delete(route('products.destroy', product.id), {
            onSuccess: () => {
                console.log('Producto eliminado con éxito.');
            },
            onError: (errors) => {
                console.error('Error al eliminar el producto:', errors);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detalles de ${product.name}`} />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Detalles de Producto: {product.name}</h1>
                    <div className="flex space-x-2">
                        <Link href={route('products.index')}>
                            <Button variant="outline">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver
                            </Button>
                        </Link>
                        <Link href={route('products.edit', product.id)}>
                            <Button variant="default">Editar Producto</Button>
                        </Link>
                    </div>
                </div>

                <div className="relative grid grid-cols-1 gap-8 rounded-lg border bg-card p-6 shadow-sm md:grid-cols-2">
                    {' '}
                    {/* Agregado 'relative' para posicionar el botón de eliminar */}
                    {/* Sección de la imagen del producto */}
                    <div className="flex items-center justify-center">
                        <img
                            src={product.image_url || `https://placehold.co/400x400/F0F4F8/1F2937?text=Sin+Imagen`}
                            alt={`Imagen de ${product.name}`}
                            className="h-auto max-h-96 w-full rounded-lg object-contain shadow-md"
                        />
                    </div>
                    {/* Sección de detalles del producto */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-medium">Estado:</span>
                            <Badge variant={product.is_active ? 'default' : 'destructive'}>{product.is_active ? 'Activo' : 'Inactivo'}</Badge>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Descripción:</p>
                            <p className="text-muted-foreground">{product.description || 'Sin descripción'}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-lg font-medium">Precio:</p>
                                <p className="text-2xl font-bold">{formattedPrice}</p>
                            </div>
                            <div>
                                <p className="text-lg font-medium">Stock:</p>
                                <p className="text-2xl font-bold">{product.stock}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-lg font-medium">ID de Producto:</p>
                            <p className="text-muted-foreground">{product.id}</p>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Creado el:</p>
                            <p className="text-muted-foreground">{new Date(product.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                    {/* Botón de eliminar en la esquina inferior derecha */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button size="icon" variant="destructive" className="absolute right-6 bottom-6">
                                {' '}
                                {/* Posicionado absolutamente en la esquina */}
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Esta acción no se puede deshacer. Esto eliminará permanentemente este producto de nuestros servidores.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete}>Continuar</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>
        </AppLayout>
    );
}
