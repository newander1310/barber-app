// resources/js/Pages/Services/Show.tsx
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

// Define la interfaz del modelo de Service
export interface Service {
    id: number;
    name: string;
    description: string | null;
    price: number;
    duration_minutes: number;
    image_url: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

interface ShowServicePageProps {
    service: Service;
}

export default function ShowService({ service }: ShowServicePageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Servicios',
            href: '/services',
        },
        {
            title: service.name,
            href: `/services/${service.id}`,
        },
    ];

    // Lógica para la eliminación
    const handleDelete = () => {
        router.delete(route('services.destroy', service.id), {
            onSuccess: () => {
                console.log('Servicio eliminado con éxito.');
            },
            onError: (errors) => {
                console.error('Error al eliminar el servicio:', errors);
            },
        });
    };

    // Formatear el precio a moneda
    const formattedPrice = new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR', // o la moneda que corresponda
    }).format(service.price);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detalles de ${service.name}`} />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Detalles de Servicio: {service.name}</h1>
                    <div className="flex space-x-2">
                        <Link href={route('services.index')}>
                            <Button variant="outline">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver
                            </Button>
                        </Link>
                        <Link href={route('services.edit', service.id)}>
                            <Button variant="default">Editar Servicio</Button>
                        </Link>
                    </div>
                </div>

                <div className="relative rounded-lg border bg-card p-6 shadow-sm">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {/* Sección de la imagen del servicio */}
                        <div className="flex items-start justify-center">
                            {service.image_url ? (
                                <img src={service.image_url} alt={`Imagen de ${service.name}`} className="w-full max-w-sm rounded-lg object-cover" />
                            ) : (
                                <div className="flex h-64 w-full max-w-sm items-center justify-center rounded-lg bg-muted">
                                    <span className="text-center text-muted-foreground">No hay imagen disponible</span>
                                </div>
                            )}
                        </div>

                        {/* Sección de detalles del servicio */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-lg font-medium">Descripción:</p>
                                <p className="text-muted-foreground">{service.description || 'No especificada'}</p>
                            </div>
                            <div>
                                <p className="text-lg font-medium">Precio:</p>
                                <p className="text-muted-foreground">{formattedPrice}</p>
                            </div>
                            <div>
                                <p className="text-lg font-medium">Duración:</p>
                                <p className="text-muted-foreground">{service.duration_minutes} minutos</p>
                            </div>
                            <div>
                                <p className="text-lg font-medium">Estado:</p>
                                <p className="text-muted-foreground">{service.is_active ? 'Activo' : 'Inactivo'}</p>
                            </div>
                            <div>
                                <p className="text-lg font-medium">ID de Servicio:</p>
                                <p className="text-muted-foreground">{service.id}</p>
                            </div>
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
                                    Esta acción no se puede deshacer. Esto eliminará permanentemente a este servicio de nuestros servidores.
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
