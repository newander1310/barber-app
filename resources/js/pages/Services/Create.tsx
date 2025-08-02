// resources/js/Pages/Services/Create.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, useForm } from '@inertiajs/react';
import React from 'react';
// No se incluye Checkbox ya que tu ejemplo original no lo tenía para is_active
// import { Checkbox } from '@/components/ui/checkbox';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Servicios',
        href: '/services',
    },
    {
        title: 'Crear Servicio',
        href: '/services/create',
    },
];

export default function CreateServiceForm() {
    // Define la estructura de datos del formulario con tipado para Servicio
    const { data, setData, post, processing, errors } = useForm<{
        name: string;
        description: string;
        price: string;
        duration_minutes: string;
        image_url: File | null; // Nuevo campo para la URL de la imagen
        is_active: boolean;
    }>({
        name: '',
        description: '',
        price: '',
        duration_minutes: '',
        image_url: null,
        is_active: true,
    });

    // Manejador del envío del formulario.
    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        // Envía los datos al controlador de Laravel para almacenar el nuevo servicio.
        post(route('services.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={'Crear Servicio'} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <CardTitle>Crear Nuevo Servicio</CardTitle>
                        <CardDescription>Complete el siguiente formulario para registrar un nuevo servicio.</CardDescription>
                    </CardHeader>
                    <form onSubmit={submit}>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* Campo Nombre */}
                                <div>
                                    <Label htmlFor="create_name">Nombre</Label>
                                    <Input
                                        id="create_name"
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
                                    <Label htmlFor="create_description">Descripción</Label>
                                    <Input
                                        id="create_description"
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
                                    <Label htmlFor="create_price">Precio</Label>
                                    <Input
                                        id="create_price"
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
                                    <Label htmlFor="create_duration_minutes">Duración (minutos)</Label>
                                    <Input
                                        id="create_duration_minutes"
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
                                    <Label htmlFor="create_image_url">Imagen del Servicio</Label>
                                    <Input
                                        id="create_image_url"
                                        type="file"
                                        name="image_url"
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('image_url', e.target.files ? e.target.files[0] : null)}
                                    />
                                    {errors.image_url && <p className="mt-1 text-sm text-red-600">{errors.image_url}</p>}
                                </div>
                                {/* Campo Activo/Inactivo */}
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="create_is_active"
                                        name="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) => setData('is_active', !!checked)}
                                    />
                                    <Label htmlFor="create_is_active">Servicio Activo</Label>
                                    {errors.is_active && <p className="mt-1 text-sm text-red-600">{errors.is_active}</p>}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end border-t p-6">
                            <Button className="ms-3" disabled={processing} type="submit">
                                Crear Servicio
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
