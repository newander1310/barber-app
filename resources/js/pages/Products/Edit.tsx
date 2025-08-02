'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { type Product } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';

interface EditProductPageProps {
    product: Product;
}

export default function EditProductForm({ product }: EditProductPageProps) {
    // Define la estructura de datos del formulario con tipado para Producto
    const { data, setData, patch, processing, errors } = useForm<{
        name: string;
        description: string;
        price: string;
        stock: string;
        image_url: string;
        is_active: boolean;
    }>({
        name: product.name,
        description: product.description || '', // Aseguramos que no sea nulo
        price: product.price.toString(),
        stock: product.stock.toString(),
        image_url: product.image_url || '',
        is_active: product.is_active,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Productos',
            href: '/products',
        },
        {
            title: `Editar: ${product.name}`,
            href: `/products/${product.id}/edit`,
        },
    ];

    // Manejador del envío del formulario.
    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        // Envía los datos al controlador de Laravel para actualizar el producto.
        // Se usa 'patch' para la solicitud de actualización.
        patch(route('products.update', product.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar: ${product.name}`} />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">Editar Producto: {product.name}</h1>
                </div>

                <form onSubmit={submit} className="w-full max-w-2xl space-y-6 rounded-lg border bg-card p-6 shadow-sm">
                    {/* Campo Nombre */}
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

                    {/* Campo Descripción */}
                    <div className="space-y-2">
                        <Label htmlFor="description">Descripción</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={data.description}
                            className={errors.description ? 'border-destructive' : ''}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        {errors.description && <p className="text-sm font-medium text-destructive">{errors.description}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Campo Precio */}
                        <div className="space-y-2">
                            <Label htmlFor="price">Precio</Label>
                            <Input
                                id="price"
                                type="number"
                                name="price"
                                value={data.price}
                                className={errors.price ? 'border-destructive' : ''}
                                onChange={(e) => setData('price', e.target.value)}
                            />
                            {errors.price && <p className="text-sm font-medium text-destructive">{errors.price}</p>}
                        </div>

                        {/* Campo Stock */}
                        <div className="space-y-2">
                            <Label htmlFor="stock">Stock</Label>
                            <Input
                                id="stock"
                                type="number"
                                name="stock"
                                value={data.stock}
                                className={errors.stock ? 'border-destructive' : ''}
                                onChange={(e) => setData('stock', e.target.value)}
                            />
                            {errors.stock && <p className="text-sm font-medium text-destructive">{errors.stock}</p>}
                        </div>
                    </div>

                    {/* Campo URL de la Imagen */}
                    <div className="space-y-2">
                        <Label htmlFor="image_url">URL de la Imagen</Label>
                        <Input
                            id="image_url"
                            type="text"
                            name="image_url"
                            value={data.image_url}
                            className={errors.image_url ? 'border-destructive' : ''}
                            onChange={(e) => setData('image_url', e.target.value)}
                        />
                        {errors.image_url && <p className="text-sm font-medium text-destructive">{errors.image_url}</p>}
                    </div>

                    {/* Campo Activo */}
                    <div className="flex items-center space-x-2">
                        <Switch id="is_active" checked={data.is_active} onCheckedChange={(checked) => setData('is_active', checked)} />
                        <Label htmlFor="is_active">Activo</Label>
                        {errors.is_active && <p className="text-sm font-medium text-destructive">{errors.is_active}</p>}
                    </div>

                    {/* Botones de acción */}
                    <div className="flex justify-end gap-2">
                        <Link href={route('products.index')}>
                            <Button variant="outline" type="button">
                                Cancelar
                            </Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Actualizando...' : 'Actualizar Producto'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
