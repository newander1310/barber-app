// resources/js/Components/Orders/columns.tsx
'use client';

import { ColumnDef } from '@tanstack/react-table';

import { Ellipsis } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';

export interface Order {
    id: number;
    customer_id: number;
    order_date: string;
    status: 'pendiente' | 'procesado' | 'entregado' | 'cancelado';
    total_amount: number;
    customer: {
        id: number;
        name: string;
    };
    products: Array<{
        id: number;
        name: string;
        price: number;
        pivot: {
            quantity: number;
            price_at_purchase: number;
        };
    }>;
}

export const columns: ColumnDef<Order>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
    },
    {
        // Se ha corregido para acceder al nombre del cliente anidado
        accessorFn: (row) => row.customer.name,
        header: 'Cliente',
        id: 'customer_name',
    },
    {
        accessorKey: 'order_date',
        header: 'Fecha Pedido',
        // Se ha agregado una función para formatear la fecha
        cell: ({ row }) => {
            const date = new Date(row.original.order_date);
            const formattedDate = new Intl.DateTimeFormat('es-ES', {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
            }).format(date);
            return <span>{formattedDate}</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Estado',
        cell: ({ row }) => {
            const status = row.original.status;
            const statusCapitalized = status.charAt(0).toUpperCase() + status.slice(1);

            let variant: 'default' | 'secondary' | 'outline' | 'destructive' = 'default';
            switch (status) {
                case 'pendiente':
                    variant = 'secondary';
                    break;
                case 'procesado':
                    variant = 'default';
                    break;
                case 'entregado':
                    variant = 'default';
                    break;
                case 'cancelado':
                    variant = 'destructive';
                    break;
            }

            return <Badge variant={variant}>{statusCapitalized}</Badge>;
        },
    },
    {
        accessorKey: 'total_amount',
        header: 'Total',
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue('total_amount'));
            const formatted = new Intl.NumberFormat('es-PE', {
                style: 'currency',
                currency: 'PEN',
            }).format(amount);
            return <div className="text-right">{formatted}</div>;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const order = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <Ellipsis className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href={route('orders.show', order.id)}>Ver</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href={route('orders.edit', order.id)}>Editar</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href={route('orders.destroy', order.id)} method="delete">
                                Eliminar
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
