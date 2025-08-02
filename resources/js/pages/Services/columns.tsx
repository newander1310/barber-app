// resources/js/Components/Services/columns.tsx
'use client';

import { ColumnDef } from '@tanstack/react-table';

import { Service } from '@/types';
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

import { Link } from '@inertiajs/react';

export const columns: ColumnDef<Service>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
    },
    {
        accessorKey: 'name',
        header: 'Nombre',
    },
    {
        accessorKey: 'description',
        header: 'Descripción',
    },
    {
        accessorKey: 'price',
        header: 'Precio',
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue('price'));
            const formatted = new Intl.NumberFormat('es-PE', {
                style: 'currency',
                currency: 'PEN',
            }).format(amount);
            return <div className="text-right">{formatted}</div>;
        },
    },
    {
        accessorKey: 'duration_minutes',
        header: 'Duración (min.)',
    },
    {
        accessorKey: 'is_active',
        header: 'Activo',
        cell: ({ row }) => {
            const isActive = row.getValue('is_active');
            return isActive ? 'Sí' : 'No';
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const service = row.original;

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
                            <Link href={route('services.show', service.id)}>Ver</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href={route('services.edit', service.id)}>Editar</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href={route('services.destroy', service.id)} method="delete">
                                Eliminar
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
