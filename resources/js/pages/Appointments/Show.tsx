// resources/js/Pages/Appointments/View.tsx
'use client';

import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Appointment } from '@/pages/Appointments/columns';

interface AppointmentsViewPageProps {
    appointment: Appointment;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Citas',
        href: '/appointments',
    },
    {
        title: 'Ver Cita',
        href: '#',
    },
];

export default function View({ appointment }: AppointmentsViewPageProps) {
    // Función para formatear la fecha
    const formattedDateTime = new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    }).format(new Date(appointment.appointment_time));

    // Función para obtener el color del badge del estado
    const getStatusVariant = (status: 'pendiente' | 'confirmada' | 'atendida' | 'cancelada'): 'default' | 'secondary' | 'outline' | 'destructive' => {
        switch (status) {
            case 'pendiente':
                return 'secondary';
            case 'confirmada':
            case 'atendida':
                return 'default';
            case 'cancelada':
                return 'destructive';
            default:
                return 'default';
        }
    };

    // Función para obtener el color del badge del estado de pago
    const getPaymentStatusVariant = (paymentStatus: 'pendiente' | 'pagado' | 'cancelado'): 'default' | 'secondary' | 'outline' | 'destructive' => {
        switch (paymentStatus) {
            case 'pendiente':
                return 'secondary';
            case 'pagado':
                return 'default';
            case 'cancelado':
                return 'destructive';
            default:
                return 'default';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Cita #${appointment.id}`} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <CardTitle>Detalles de la Cita #{appointment.id}</CardTitle>
                            <div className="flex items-center space-x-2">
                                <Link href={route('appointments.edit', appointment.id)}>
                                    <Button variant="default" size="sm">
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Editar
                                    </Button>
                                </Link>
                                <Link href={route('appointments.destroy', appointment.id)} method="delete" as="button">
                                    <Button variant="destructive" size="sm">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Eliminar
                                    </Button>
                                </Link>
                                <Link href={route('appointments.index')}>
                                    <Button variant="outline" size="sm">
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                        Volver
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <CardDescription>Información completa de la cita, incluyendo cliente, barbero, servicio y estado.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Información del Cliente */}
                            <div>
                                <h3 className="text-lg font-semibold">Cliente</h3>
                                <p>{appointment.customer.name}</p>
                            </div>

                            {/* Información del Barbero */}
                            <div>
                                <h3 className="text-lg font-semibold">Barbero</h3>
                                <p>{appointment.employee.name}</p>
                            </div>

                            {/* Información del Servicio */}
                            <div>
                                <h3 className="text-lg font-semibold">Servicio</h3>
                                <p>{appointment.service.name}</p>
                                <p className="text-sm text-gray-500">Duración: {appointment.service.duration_minutes} min</p>
                            </div>

                            {/* Fecha y Hora */}
                            <div>
                                <h3 className="text-lg font-semibold">Fecha y Hora</h3>
                                <p>{formattedDateTime}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Estado de la Cita */}
                            <div>
                                <h3 className="text-lg font-semibold">Estado de la Cita</h3>
                                <Badge variant={getStatusVariant(appointment.status)}>
                                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                </Badge>
                            </div>

                            {/* Estado de Pago */}
                            <div>
                                <h3 className="text-lg font-semibold">Estado de Pago</h3>
                                <Badge variant={getPaymentStatusVariant(appointment.payment_status)}>
                                    {appointment.payment_status.charAt(0).toUpperCase() + appointment.payment_status.slice(1)}
                                </Badge>
                            </div>
                        </div>

                        {/* Notas */}
                        {appointment.notes && (
                            <div>
                                <h3 className="text-lg font-semibold">Notas</h3>
                                <p className="text-gray-700">{appointment.notes}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
