'use client';

import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, CalendarIcon, Plus, Save, Trash2 } from 'lucide-react';
import React, { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

// Definimos las interfaces para los datos que se recibirán en las props.
interface OrdersEditPageProps {
    order: {
        id: number;
        customer_id: number;
        order_date: string;
        status: 'pendiente' | 'procesado' | 'entregado' | 'cancelado';
        payment_method: string;
        notes: string;
        products: Array<{ id: number; quantity: number; price_at_purchase: number }>;
    };
    customers: Array<{ id: number; name: string }>;
    products: Array<{ id: number; name: string; price: number }>;
}

// Las migas de pan (breadcrumbs) para la navegación.
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pedidos',
        href: '/orders',
    },
    {
        title: 'Editar Pedido',
        href: '#',
    },
];

// Componente para el selector de fecha y hora, reutilizado del archivo Create.
const DateTimePicker = ({
    value,
    onChange,
    label,
    error,
}: {
    value: string | null;
    onChange: (date: string) => void;
    label: string;
    error?: string | undefined;
}) => {
    const selectedDate = value ? new Date(value) : undefined;
    const formattedDate = value
        ? new Date(value).toLocaleDateString('es-ES', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
          })
        : 'Selecciona una fecha';

    return (
        <div className="flex flex-col space-y-1.5">
            <Label htmlFor={label.toLowerCase().replace(/ /g, '-')}>{label}</Label>
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant={'outline'} className={cn('w-full justify-start text-left font-normal', !value && 'text-muted-foreground')}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        <span>{formattedDate}</span>
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => {
                            if (date) {
                                const newDate = new Date(date);
                                const originalTime = value ? new Date(value) : new Date();
                                newDate.setHours(originalTime.getHours(), originalTime.getMinutes());
                                onChange(newDate.toISOString());
                            }
                        }}
                        initialFocus
                    />
                    <Separator />
                    <div className="p-3">
                        <Label>Hora:</Label>
                        <Input
                            type="time"
                            value={
                                value ? new Date(value).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false }) : '00:00'
                            }
                            onChange={(e) => {
                                const [hours, minutes] = e.target.value.split(':');
                                const finalDate = new Date(value || new Date());
                                finalDate.setHours(Number(hours), Number(minutes));
                                onChange(finalDate.toISOString());
                            }}
                        />
                    </div>
                </PopoverContent>
            </Popover>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default function Edit({ order, customers, products }: OrdersEditPageProps) {
    // Usamos useForm para manejar los datos del pedido y sus cambios.
    // Inicializamos el formulario con los datos del pedido que viene en los props.
    const { data, setData, put, processing, errors } = useForm({
        customer_id: order.customer_id.toString(),
        order_date: order.order_date,
        status: order.status,
        payment_method: order.payment_method,
        notes: order.notes,
        // Los productos se mapean para que los IDs sean strings,
        // ya que el componente <Select> usa strings como valor.
        products: order.products.map((item) => ({
            id: item.id.toString(),
            quantity: item.quantity,
            price_at_purchase: item.price_at_purchase,
        })),
    });

    // Calcula el monto total del pedido en tiempo real.
    const totalAmount = useMemo(() => {
        return data.products.reduce((acc, product) => acc + product.quantity * product.price_at_purchase, 0);
    }, [data.products]);

    // Función para agregar un nuevo producto al pedido.
    const handleAddProduct = () => {
        setData('products', [...data.products, { id: '', quantity: 1, price_at_purchase: 0 }]);
    };

    // Función para remover un producto del pedido.
    const handleRemoveProduct = (index: number) => {
        const newProducts = [...data.products];
        newProducts.splice(index, 1);
        setData('products', newProducts);
    };

    // Función para manejar los cambios en los campos de un producto.
    const handleProductChange = (index: number, field: string, value: string | number) => {
        const newProducts = [...data.products];
        const updatedProduct = { ...newProducts[index], [field]: value };

        // Si se cambia el producto, actualiza el precio por defecto.
        if (field === 'id') {
            const selectedProduct = products.find((p) => p.id.toString() === value);
            updatedProduct.price_at_purchase = selectedProduct ? selectedProduct.price : 0;
        }

        newProducts[index] = updatedProduct;
        setData('products', newProducts);
    };

    // Función que se llama al enviar el formulario.
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // Usamos Inertia.js para enviar la petición PUT a la ruta de actualización.
        put(route('orders.update', order.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar Pedido #${order.id}`} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Editar Pedido #{order.id}</CardTitle>
                            <Link href={route('orders.index')}>
                                <Button variant="outline">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Volver
                                </Button>
                            </Link>
                        </div>
                        <CardDescription>Edite los detalles del pedido.</CardDescription>
                    </CardHeader>
                    <form onSubmit={submit}>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* Campo Cliente */}
                                <div>
                                    <Label htmlFor="customer_id">Cliente</Label>
                                    <Select value={data.customer_id} onValueChange={(value) => setData('customer_id', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un cliente" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {customers.map((customer) => (
                                                <SelectItem key={customer.id} value={customer.id.toString()}>
                                                    {customer.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.customer_id && <p className="mt-1 text-sm text-red-600">{errors.customer_id}</p>}
                                </div>
                                {/* Campo Fecha y Hora del Pedido */}
                                <DateTimePicker
                                    label="Fecha del Pedido"
                                    value={data.order_date}
                                    onChange={(value) => setData('order_date', value)}
                                    error={errors.order_date}
                                />
                                {/* Campo Estado del Pedido */}
                                <div>
                                    <Label htmlFor="status">Estado del Pedido</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) => setData('status', value as 'pendiente' | 'procesado' | 'entregado' | 'cancelado')}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona el estado del pedido" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pendiente">Pendiente</SelectItem>
                                            <SelectItem value="procesado">Procesado</SelectItem>
                                            <SelectItem value="entregado">Entregado</SelectItem>
                                            <SelectItem value="cancelado">Cancelado</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                                </div>
                                {/* Campo Método de Pago */}
                                <div>
                                    <Label htmlFor="payment_method">Método de Pago</Label>
                                    <Input
                                        id="payment_method"
                                        value={data.payment_method}
                                        onChange={(e) => setData('payment_method', e.target.value)}
                                        placeholder="Efectivo, Yape, Tarjeta, etc."
                                    />
                                    {errors.payment_method && <p className="mt-1 text-sm text-red-600">{errors.payment_method}</p>}
                                </div>
                            </div>

                            <Separator />

                            {/* Sección de Productos */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">Productos</h3>
                                    <Button type="button" variant="outline" size="sm" onClick={handleAddProduct}>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Agregar Producto
                                    </Button>
                                </div>
                                {data.products.length > 0 ? (
                                    data.products.map((productItem, index) => (
                                        <div key={index} className="grid grid-cols-1 items-end gap-2 md:grid-cols-4 md:gap-4">
                                            {/* Selector de Producto */}
                                            <div className="md:col-span-2">
                                                <Label htmlFor={`product-${index}`}>Producto</Label>
                                                <Select value={productItem.id} onValueChange={(value) => handleProductChange(index, 'id', value)}>
                                                    <SelectTrigger id={`product-${index}`}>
                                                        <SelectValue placeholder="Selecciona un producto" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {products.map((product) => (
                                                            <SelectItem key={product.id} value={product.id.toString()}>
                                                                {product.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            {/* Cantidad */}
                                            <div>
                                                <Label htmlFor={`quantity-${index}`}>Cantidad</Label>
                                                <Input
                                                    id={`quantity-${index}`}
                                                    type="number"
                                                    value={productItem.quantity}
                                                    onChange={(e) => handleProductChange(index, 'quantity', Number(e.target.value))}
                                                    min="1"
                                                />
                                            </div>
                                            {/* Precio Unitario */}
                                            <div>
                                                <Label htmlFor={`price_at_purchase-${index}`}>Precio</Label>
                                                <Input
                                                    id={`price_at_purchase-${index}`}
                                                    type="number"
                                                    value={productItem.price_at_purchase}
                                                    onChange={(e) => handleProductChange(index, 'price_at_purchase', Number(e.target.value))}
                                                />
                                            </div>
                                            <Button type="button" variant="destructive" size="icon" onClick={() => handleRemoveProduct(index)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">No hay productos en el pedido.</p>
                                )}
                                {errors.products && <p className="mt-1 text-sm text-red-600">{errors.products}</p>}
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
                                <Textarea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} />
                                {errors.notes && <p className="mt-1 text-sm text-red-600">{errors.notes}</p>}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Guardar Cambios
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
