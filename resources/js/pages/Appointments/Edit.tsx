// resources/js/Pages/Appointments/Edit.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, CalendarIcon } from 'lucide-react';
import React from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Appointment } from '@/pages/Appointments/columns';

// Tipos para las props que recibe la página de edición
interface AppointmentsEditPageProps {
    appointment: Appointment;
    customers: Array<{ id: number; name: string }>;
    employees: Array<{ id: number; name: string }>;
    services: Array<{ id: number; name: string; duration_minutes: number }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Citas',
        href: '/appointments',
    },
    {
        title: 'Editar Cita',
        href: '#',
    },
];

// Componente para el selector de fecha y hora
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

export default function EditAppointmentForm({ appointment, customers, employees, services }: AppointmentsEditPageProps) {
    const { data, setData, put, processing, errors } = useForm({
        customer_id: appointment.customer.id.toString(),
        employee_id: appointment.employee.id.toString(),
        service_id: appointment.service.id.toString(),
        appointment_time: appointment.appointment_time,
        status: appointment.status,
        payment_status: appointment.payment_status,
        notes: appointment.notes || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        put(route('appointments.update', appointment.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar Cita #${appointment.id}`} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Editar Cita #{appointment.id}</CardTitle>
                            <Link href={route('appointments.index')}>
                                <Button variant="outline">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Volver
                                </Button>
                            </Link>
                        </div>
                        <CardDescription>Modifique los detalles de la cita y guarde los cambios.</CardDescription>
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
                                {/* Campo Barbero */}
                                <div>
                                    <Label htmlFor="employee_id">Barbero</Label>
                                    <Select value={data.employee_id} onValueChange={(value) => setData('employee_id', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un barbero" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {employees.map((employee) => (
                                                <SelectItem key={employee.id} value={employee.id.toString()}>
                                                    {employee.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.employee_id && <p className="mt-1 text-sm text-red-600">{errors.employee_id}</p>}
                                </div>
                                {/* Campo Servicio */}
                                <div>
                                    <Label htmlFor="service_id">Servicio</Label>
                                    <Select value={data.service_id} onValueChange={(value) => setData('service_id', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un servicio" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {services.map((service) => (
                                                <SelectItem key={service.id} value={service.id.toString()}>
                                                    {service.name} ({service.duration_minutes} min)
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.service_id && <p className="mt-1 text-sm text-red-600">{errors.service_id}</p>}
                                </div>
                                {/* Campo Fecha y Hora de la Cita */}
                                <DateTimePicker
                                    label="Fecha y Hora de la Cita"
                                    value={data.appointment_time}
                                    onChange={(value) => setData('appointment_time', value)}
                                    error={errors.appointment_time}
                                />
                                {/* Campo Estado de la Cita */}
                                <div>
                                    <Label htmlFor="status">Estado de la Cita</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) => setData('status', value as 'pendiente' | 'confirmada' | 'atendida' | 'cancelada')}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona el estado de la cita" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pendiente">Pendiente</SelectItem>
                                            <SelectItem value="confirmada">Confirmada</SelectItem>
                                            <SelectItem value="atendida">Atendida</SelectItem>
                                            <SelectItem value="cancelada">Cancelada</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                                </div>
                                {/* Campo Estado de Pago */}
                                <div>
                                    <Label htmlFor="payment_status">Estado de Pago</Label>
                                    <Select
                                        value={data.payment_status}
                                        onValueChange={(value) => setData('payment_status', value as 'pendiente' | 'pagado' | 'cancelado')}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona el estado de pago" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pendiente">Pendiente</SelectItem>
                                            <SelectItem value="pagado">Pagado</SelectItem>
                                            <SelectItem value="cancelado">Cancelado</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.payment_status && <p className="mt-1 text-sm text-red-600">{errors.payment_status}</p>}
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
                                Guardar Cambios
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
