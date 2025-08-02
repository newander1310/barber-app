// resources/js/Components/Products/columns.tsx
'use client';

import { ColumnDef } from '@tanstack/react-table';

import { Ellipsis } from 'lucide-react';

import { Product } from '@/types';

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

export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
    },
    {
        accessorKey: 'name',
        header: 'Nombre',
        cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
    },
    {
        accessorKey: 'price',
        header: 'Precio',
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue('price'));
            const formatted = new Intl.NumberFormat('es-PE', {
                // Ajusta la localización si es necesario
                style: 'currency',
                currency: 'PEN', // Ajusta la moneda si es necesario (ej. USD, EUR)
            }).format(amount);
            return <div className="text-right">{formatted}</div>;
        },
    },
    {
        accessorKey: 'stock',
        header: 'Stock',
        cell: ({ row }) => <div className="text-right">{row.getValue('stock')}</div>,
    },
    {
        accessorKey: 'is_active',
        header: 'Estado',
        cell: ({ row }) => (
            <Badge variant={row.getValue('is_active') ? 'default' : 'destructive'}>{row.getValue('is_active') ? 'Activo' : 'Inactivo'}</Badge>
        ),
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const product = row.original;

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
                            <Link href={route('products.show', product.id)}>Ver</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href={route('products.edit', product.id)}>Editar</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href={route('products.destroy', product.id)} method="delete">
                                Eliminar
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
