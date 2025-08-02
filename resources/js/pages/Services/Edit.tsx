// resources/js/Pages/Services/Edit.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type Service } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

interface EditServicePageProps {
    service: Service;
}

export default function EditServiceForm({ service }: EditServicePageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Servicios',
            href: '/services',
        },
        {
            title: service.name,
            href: `/services/${service.id}`,
        },
        {
            title: 'Editar',
            href: `/services/${service.id}/edit`,
        },
    ];

    const { data, setData, patch, processing, errors } = useForm<{
        name: string;
        description: string;
        price: string;
        duration_minutes: string;
        image_url: File | null;
        is_active: boolean;
        _method: 'put'; // Necesario para el envío PUT/PATCH con Inertia
    }>({
        name: service.name,
        description: service.description || '',
        price: service.price.toString(),
        duration_minutes: service.duration_minutes.toString(),
        image_url: null, // El archivo se manejará por separado
        is_active: service.is_active,
        _method: 'put', // Se usa para simular un método PUT/PATCH en el formulario
    });

    // Manejador del envío del formulario.
    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        patch(route('services.update', service.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={'Editar Servicio'} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Editar Servicio</CardTitle>
                            <Link href={route('services.index')}>
                                <Button variant="outline">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Volver
                                </Button>
                            </Link>
                        </div>
                        <CardDescription>Modifique los detalles del servicio y guarde los cambios.</CardDescription>
                    </CardHeader>
                    <form onSubmit={submit}>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* Campo Nombre */}
                                <div>
                                    <Label htmlFor="edit_name">Nombre</Label>
                                    <Input
                                        id="edit_name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                </div>
                                {/* Campo Descripción */}
                                <div>
                                    <Label htmlFor="edit_description">Descripción</Label>
                                    <Input
                                        id="edit_description"
                                        type="text"
                                        name="description"
                                        value={data.description}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('description', e.target.value)}
                                    />
                                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                </div>
                                {/* Campo Precio */}
                                <div>
                                    <Label htmlFor="edit_price">Precio</Label>
                                    <Input
                                        id="edit_price"
                                        type="number"
                                        name="price"
                                        value={data.price}
                                        step="0.01"
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('price', e.target.value)}
                                    />
                                    {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
                                </div>
                                {/* Campo Duración en Minutos */}
                                <div>
                                    <Label htmlFor="edit_duration_minutes">Duración (minutos)</Label>
                                    <Input
                                        id="edit_duration_minutes"
                                        type="number"
                                        name="duration_minutes"
                                        value={data.duration_minutes}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('duration_minutes', e.target.value)}
                                    />
                                    {errors.duration_minutes && <p className="mt-1 text-sm text-red-600">{errors.duration_minutes}</p>}
                                </div>
                                {/* Campo URL de la Imagen */}
                                <div>
                                    <Label htmlFor="edit_image_url">Imagen del Servicio</Label>
                                    <Input
                                        id="edit_image_url"
                                        type="file"
                                        name="image_url"
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('image_url', e.target.files ? e.target.files[0] : null)}
                                    />
                                    {errors.image_url && <p className="mt-1 text-sm text-red-600">{errors.image_url}</p>}
                                    {service.image_url && (
                                        <div className="mt-2 flex items-center space-x-2 text-sm text-muted-foreground">
                                            <span>Imagen actual:</span>
                                            <a
                                                href={service.image_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-500 hover:underline"
                                            >
                                                Ver
                                            </a>
                                        </div>
                                    )}
                                </div>
                                {/* Campo Activo/Inactivo */}
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="edit_is_active"
                                        name="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) => setData('is_active', !!checked)}
                                    />
                                    <Label htmlFor="edit_is_active">Servicio Activo</Label>
                                    {errors.is_active && <p className="mt-1 text-sm text-red-600">{errors.is_active}</p>}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end border-t p-6">
                            <Button className="ms-3" disabled={processing} type="submit">
                                Actualizar Servicio
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
