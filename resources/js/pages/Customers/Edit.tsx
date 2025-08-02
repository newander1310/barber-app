import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { type Customer } from '@/pages/Customers/columns';

interface EditCustomerPageProps {
    customer: Customer;
}

export default function Edit({ customer }: EditCustomerPageProps) {
    const { data, setData, patch, processing, errors } = useForm<{
        document_type: string | null;
        document_number: string | null;
        code: string;
        name: string;
        email: string;
        phone: string;
        address: string;
    }>({
        document_type: customer.document_type || '',
        document_number: customer.document_number || '',
        code: customer.code || '',
        name: customer.name || '',
        email: customer.email || '',
        phone: customer.phone || '',
        address: customer.address || '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Clientes',
            href: '/customers',
        },
        {
            title: `Editar: ${customer.name}`,
            href: `/customers/${customer.id}/edit`,
        },
    ];

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('customers.update', customer.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar: ${customer.name}`} />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">Editar Cliente: {customer.name}</h1>
                </div>

                <div className="w-full max-w-2xl rounded-lg border bg-card p-6 shadow-sm">
                    <form onSubmit={onSubmit} className="space-y-6">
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

                        {/* El campo de código es visible pero no editable. */}
                        <div className="space-y-2">
                            <Label htmlFor="code">Código</Label>
                            <Input
                                id="code"
                                type="text"
                                name="code"
                                value={data.code}
                                readOnly
                                className={`cursor-not-allowed bg-muted ${errors.code ? 'border-destructive' : ''}`}
                            />
                            <p className="text-sm text-muted-foreground">El código de cliente no puede ser modificado.</p>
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
                                {processing ? 'Actualizando...' : 'Actualizar Cliente'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
