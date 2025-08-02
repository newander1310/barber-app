// resources/js/Components/Appointments/columns.tsx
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

// Este tipo define la forma de nuestros datos para una Cita.
export type Appointment = {
    id: number;
    customer_id: number;
    employee_id: number;
    service_id: number;
    price: number;
    payment_status: 'pendiente' | 'pagado' | 'cancelado';
    payment_method: string | null;
    start_time: string | null;
    end_time: string | null;
    appointment_time: string;
    status: 'pendiente' | 'confirmada' | 'atendida' | 'cancelada';
    notes: string | null;
    customer: {
        id: number;
        name: string;
    };
    employee: {
        id: number;
        name: string;
    };
    service: {
        id: number;
        name: string;
        duration_minutes: number;
    };
};

export const columns: ColumnDef<Appointment>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
    },
    {
        // Usa accessorFn para acceder a la propiedad anidada 'name' del objeto 'customer'
        accessorFn: (row) => row.customer.name, // El nombre del cliente
        header: 'Cliente',
        id: 'customer_name', // Se puede agregar un ID para referencia
    },
    {
        // Usa accessorFn para acceder a la propiedad anidada 'name' del objeto 'employee'
        accessorFn: (row) => row.employee.name,
        header: 'Barbero',
        id: 'employee_name',
    },
    {
        // Usa accessorFn para acceder a la propiedad anidada 'name' del objeto 'service'
        accessorFn: (row) => row.service.name,
        header: 'Servicio',
        id: 'service_name',
    },
    {
        accessorKey: 'appointment_time',
        header: 'Fecha y Hora',
        cell: ({ row }) => {
            const date = new Date(row.original.appointment_time);
            // Formatea la fecha en un formato más legible
            const formattedDate = new Intl.DateTimeFormat('es-ES', {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true, // Usa formato de 12 horas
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
                case 'confirmada':
                    variant = 'default';
                    break;
                case 'atendida':
                    variant = 'default';
                    break;
                case 'cancelada':
                    variant = 'destructive';
                    break;
            }

            return <Badge variant={variant}>{statusCapitalized}</Badge>;
        },
    },
    {
        accessorKey: 'payment_status',
        header: 'Estado de Pago',
        cell: ({ row }) => {
            const paymentStatus = row.original.payment_status;
            const paymentStatusCapitalized = paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1);

            let variant: 'default' | 'secondary' | 'outline' | 'destructive' = 'default';
            switch (paymentStatus) {
                case 'pendiente':
                    variant = 'secondary';
                    break;
                case 'pagado':
                    variant = 'default';
                    break;
                case 'cancelado':
                    variant = 'destructive';
                    break;
            }

            return <Badge variant={variant}>{paymentStatusCapitalized}</Badge>;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const appointment = row.original;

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
                            <Link href={route('appointments.show', appointment.id)}>Ver</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link href={route('appointments.edit', appointment.id)}>Editar</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <Link href={route('appointments.destroy', appointment.id)} method="delete">
                                Eliminar
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
