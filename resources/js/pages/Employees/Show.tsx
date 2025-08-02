// resources/js/Pages/Employees/Show.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';

interface Service {
    id: number;
    name: string;
}

interface WorkSchedule {
    day: string;
    start: string;
    end: string;
}

interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string;
    position: string;
    avatar_url: string | null;
    active: boolean;
    work_schedule: WorkSchedule[];
    services: Service[];
}

interface ShowEmployeeProps {
    employee: Employee;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Empleados', href: '/employees' },
    { title: 'Ver Detalles', href: '#' },
];

export default function ShowEmployee({ employee }: ShowEmployeeProps) {
    const handleDelete = () => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este empleado?')) {
            router.delete(route('employees.destroy', { employee: employee.id }));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Empleado: ${employee.name}`} />
            <div className="container mx-auto py-10">
                <Card className="relative mx-auto max-w-4xl">
                    {/* Botón eliminar */}
                    <div className="absolute top-4 right-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-800"
                            onClick={handleDelete}
                            title="Eliminar Empleado"
                        >
                            <Trash2 className="h-5 w-5" />
                        </Button>
                    </div>

                    <CardHeader>
                        <CardTitle>{employee.name}</CardTitle>
                        <CardDescription>Detalles del empleado</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        {/* Avatar */}
                        <div className="flex items-center space-x-4">
                            <img
                                src={employee.avatar_url || '/storage/avatars/avatar-default.webp'}
                                alt={`Avatar de ${employee.name}`}
                                className="h-24 w-24 rounded-full border-2 border-gray-300 object-cover"
                            />
                            <div>
                                <p className="text-lg font-semibold">{employee.position}</p>
                                <p className="text-sm text-gray-500">{employee.active ? 'Activo' : 'Inactivo'}</p>
                            </div>
                        </div>

                        {/* Información de contacto */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            <div>
                                <Label>Nombre</Label>
                                <p>{employee.name}</p>
                            </div>
                            <div>
                                <Label>Email</Label>
                                <p>{employee.email}</p>
                            </div>
                            <div>
                                <Label>Teléfono</Label>
                                <p>{employee.phone}</p>
                            </div>
                        </div>

                        {/* Servicios ofrecidos */}
                        <div>
                            <Label>Servicios que ofrece</Label>
                            <ul className="mt-1 list-inside list-disc text-sm text-gray-700 dark:text-gray-200">
                                {employee.services.length > 0 ? (
                                    employee.services.map((service) => <li key={service.id}>{service.name}</li>)
                                ) : (
                                    <li>No hay servicios asignados</li>
                                )}
                            </ul>
                        </div>

                        {/* Horario de trabajo */}
                        <div>
                            <Label>Horario de trabajo</Label>
                            <div className="mt-2 space-y-2">
                                {employee.work_schedule && employee.work_schedule.length > 0 ? (
                                    employee.work_schedule.map((schedule) => (
                                        <div key={schedule.day} className="flex items-center justify-between rounded-md border p-2 text-sm">
                                            <span className="font-medium">{schedule.day}</span>
                                            <span>
                                                {schedule.start} - {schedule.end}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">No se ha definido horario de trabajo.</p>
                                )}
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-end border-t p-6">
                        <Link
                            href={route('employees.index')}
                            className="inline-flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100"
                        >
                            Volver
                        </Link>
                        <Link
                            href={route('employees.edit', { employee: employee.id })}
                            className="ms-3 inline-flex h-10 items-center justify-center rounded-md bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
                        >
                            Editar
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </AppLayout>
    );
}
