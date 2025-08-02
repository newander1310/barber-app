// resources/js/Pages/Customers/Create.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Clientes',
        href: '/customers',
    },
    {
        title: 'Crear Cliente',
        href: '/customers/create',
    },
];

export default function CreateCustomerForm() {
    // Define la estructura de datos del formulario con tipado para Cliente
    const { data, setData, post, processing, errors } = useForm<{
        document_type: string | null;
        document_number: string | null;
        code: string;
        name: string;
        email: string;
        phone: string;
        address: string;
    }>({
        document_type: null,
        document_number: '',
        code: '',
        name: '',
        email: '',
        phone: '',
        address: '',
    });

    // Manejador del envío del formulario.
    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        // Envía los datos al controlador de Laravel para almacenar el nuevo cliente.
        post(route('customers.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto py-10">
                <Head title={'Crear Cliente'} />
                <form onSubmit={submit} className="w-full max-w-2xl space-y-6 rounded-lg border bg-card p-6 shadow-sm">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="document_type">Tipo de Documento</Label>
                            <Select onValueChange={(value) => setData('document_type', value)} value={data.document_type || ''}>
                                <SelectTrigger className={errors.document_type ? 'border-destructive' : ''}>
                                    <SelectValue placeholder="Selecciona un tipo" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="DNI">DNI</SelectItem>
                                    <SelectItem value="CE">CE</SelectItem>
                                    <SelectItem value="PAS">PAS</SelectItem>
                                    <SelectItem value="PTP">PTP</SelectItem>
                                    <SelectItem value="SD">SD</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.document_type && <p className="text-sm font-medium text-destructive">{errors.document_type}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="document_number">Número de Documento</Label>
                            <Input
                                id="document_number"
                                type="text"
                                name="document_number"
                                value={data.document_number || ''}
                                className={errors.document_number ? 'border-destructive' : ''}
                                onChange={(e) => setData('document_number', e.target.value)}
                            />
                            {errors.document_number && <p className="text-sm font-medium text-destructive">{errors.document_number}</p>}
                        </div>
                    </div>

                    {/* El campo de código ahora es visible pero no editable. */}
                    <div className="space-y-2">
                        <Label htmlFor="code">Código</Label>
                        <Input
                            id="code"
                            type="text"
                            name="code"
                            value={data.code}
                            readOnly // Hace el campo no editable
                            className={`cursor-not-allowed bg-muted ${errors.code ? 'border-destructive' : ''}`}
                            onChange={(e) => setData('code', e.target.value)}
                        />
                        <p className="text-sm text-muted-foreground">Este código se generará automáticamente al crear el cliente.</p>
                        {errors.code && <p className="text-sm font-medium text-destructive">{errors.code}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input
                            id="name"
                            type="text"
                            name="name"
                            value={data.name}
                            className={errors.name ? 'border-destructive' : ''}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-sm font-medium text-destructive">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className={errors.email ? 'border-destructive' : ''}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        {errors.email && <p className="text-sm font-medium text-destructive">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={data.phone}
                            className={errors.phone ? 'border-destructive' : ''}
                            onChange={(e) => setData('phone', e.target.value)}
                        />
                        {errors.phone && <p className="text-sm font-medium text-destructive">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address">Dirección</Label>
                        <Input
                            id="address"
                            type="text"
                            name="address"
                            value={data.address}
                            className={errors.address ? 'border-destructive' : ''}
                            onChange={(e) => setData('address', e.target.value)}
                        />
                        {errors.address && <p className="text-sm font-medium text-destructive">{errors.address}</p>}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Link href={route('customers.index')}>
                            <Button variant="outline" type="button">
                                Cancelar
                            </Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creando...' : 'Crear Cliente'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
