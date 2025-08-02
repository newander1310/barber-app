'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

// Definimos las interfaces para los datos que se recibirán en las props.
interface OrdersShowPageProps {
    order: {
        id: number;
        customer_id: number;
        order_date: string;
        status: 'pendiente' | 'procesado' | 'entregado' | 'cancelado';
        payment_method: string;
        notes: string;
        // Los productos del pedido, tal como se almacenan en el backend.
        products: Array<{ id: number; quantity: number; price_at_purchase: number }>;
    };
    customers: Array<{ id: number; name: string }>;
    products: Array<{ id: number; name: string; price: number }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pedidos',
        href: '/orders',
    },
    {
        title: 'Detalles del Pedido',
        href: '#',
    },
];

export default function Show({ order, customers, products }: OrdersShowPageProps) {
    // Busca el nombre del cliente basado en el ID del pedido.
    const customerName = useMemo(() => {
        const customer = customers.find((c) => c.id === order.customer_id);
        return customer ? customer.name : 'Cliente desconocido';
    }, [order.customer_id, customers]);

    // Calcula el monto total del pedido en tiempo real.
    const totalAmount = useMemo(() => {
        return order.products.reduce((acc, product) => acc + product.quantity * product.price_at_purchase, 0);
    }, [order.products]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Pedido #${order.id}`} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Detalles del Pedido #{order.id}</CardTitle>
                            <Link href={route('orders.index')}>
                                <Button variant="outline">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Volver
                                </Button>
                            </Link>
                        </div>
                        <CardDescription>Información detallada del pedido.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Campo Cliente */}
                            <div>
                                <Label htmlFor="customer_name">Cliente</Label>
                                <Input id="customer_name" value={customerName} readOnly />
                            </div>
                            {/* Campo Fecha y Hora del Pedido */}
                            <div>
                                <Label htmlFor="order_date">Fecha del Pedido</Label>
                                <Input
                                    id="order_date"
                                    value={new Date(order.order_date).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: '2-digit',
                                        day: '2-digit',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                    readOnly
                                />
                            </div>
                            {/* Campo Estado del Pedido */}
                            <div>
                                <Label htmlFor="status">Estado del Pedido</Label>
                                <Input id="status" value={order.status} readOnly />
                            </div>
                            {/* Campo Método de Pago */}
                            <div>
                                <Label htmlFor="payment_method">Método de Pago</Label>
                                <Input id="payment_method" value={order.payment_method} readOnly />
                            </div>
                        </div>

                        <Separator />

                        {/* Sección de Productos */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold">Productos</h3>
                            </div>
                            {order.products.length > 0 ? (
                                order.products.map((productItem, index) => {
                                    const productDetail = products.find((p) => p.id === productItem.id);
                                    const productName = productDetail ? productDetail.name : 'Producto desconocido';
                                    return (
                                        <div key={index} className="grid grid-cols-1 items-end gap-2 md:grid-cols-3 md:gap-4">
                                            {/* Nombre del Producto */}
                                            <div className="md:col-span-1">
                                                <Label>Producto</Label>
                                                <Input value={productName} readOnly />
                                            </div>
                                            {/* Cantidad */}
                                            <div>
                                                <Label>Cantidad</Label>
                                                <Input type="number" value={productItem.quantity} readOnly />
                                            </div>
                                            {/* Precio Unitario */}
                                            <div>
                                                <Label>Precio Unitario</Label>
                                                <Input type="number" value={productItem.price_at_purchase} readOnly />
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="text-sm text-gray-500">No hay productos en el pedido.</p>
                            )}
                        </div>

                        <Separator />

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Campo Monto Total (no editable) */}
                            <div>
                                <Label htmlFor="total_amount">Monto Total</Label>
                                <Input
                                    id="total_amount"
                                    value={new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(totalAmount)}
                                    readOnly
                                    className="text-lg font-bold"
                                />
                            </div>
                        </div>

                        {/* Campo Notas */}
                        <div className="space-y-1.5">
                            <Label htmlFor="notes">Notas</Label>
                            <Textarea id="notes" value={order.notes} readOnly />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
