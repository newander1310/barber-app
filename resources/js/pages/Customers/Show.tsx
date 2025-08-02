// resources/js/Pages/Customers/Show.tsx
'use client';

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
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Trash2 } from 'lucide-react';

// Define la interfaz del modelo de Customer
export interface Customer {
    id: number;
    name: string;
    email: string;
    phone_number: string | null;
    address: string | null;
    created_at: string;
    updated_at: string;
}

interface ShowCustomerPageProps {
    customer: Customer;
}

export default function ShowCustomer({ customer }: ShowCustomerPageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Clientes',
            href: '/customers',
        },
        {
            title: customer.name,
            href: `/customers/${customer.id}`,
        },
    ];

    // Lógica para la eliminación
    const handleDelete = () => {
        router.delete(route('customers.destroy', customer.id), {
            onSuccess: () => {
                console.log('Cliente eliminado con éxito.');
            },
            onError: (errors) => {
                console.error('Error al eliminar el cliente:', errors);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detalles de ${customer.name}`} />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Detalles de Cliente: {customer.name}</h1>
                    <div className="flex space-x-2">
                        <Link href={route('customers.index')}>
                            <Button variant="outline">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver
                            </Button>
                        </Link>
                        <Link href={route('customers.edit', customer.id)}>
                            <Button variant="default">Editar Cliente</Button>
                        </Link>
                    </div>
                </div>

                <div className="relative rounded-lg border bg-card p-6 shadow-sm">
                    {' '}
                    {/* Eliminado el grid para ocupar el espacio completo */}
                    {/* Sección de detalles del cliente */}
                    <div className="space-y-4">
                        <div>
                            <p className="text-lg font-medium">Email:</p>
                            <p className="text-muted-foreground">{customer.email}</p>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Teléfono:</p>
                            <p className="text-muted-foreground">{customer.phone_number || 'No especificado'}</p>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Dirección:</p>
                            <p className="text-muted-foreground">{customer.address || 'No especificada'}</p>
                        </div>
                        <div>
                            <p className="text-lg font-medium">ID de Cliente:</p>
                            <p className="text-muted-foreground">{customer.id}</p>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Creado el:</p>
                            <p className="text-muted-foreground">{new Date(customer.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                    {/* Botón de eliminar en la esquina inferior derecha */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button size="icon" variant="destructive" className="absolute right-6 bottom-6">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Esta acción no se puede deshacer. Esto eliminará permanentemente a este cliente de nuestros servidores.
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
