// resources/js/Pages/Employees/Edit.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Employee, type WorkSchedule } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import React, { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const GENERIC_AVATAR_URL = '/storage/avatars/avatar-default.webp';
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

interface Service {
    id: number;
    name: string;
}

interface EditProps {
    employee: Employee;
    services: Service[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Empleados', href: '/employees' },
    { title: 'Editar Empleado', href: '#' },
];

export default function Edit({ employee, services }: EditProps) {
    const { data, setData, put, processing, errors, clearErrors, setError } = useForm<{
        name: string;
        email: string;
        phone: string;
        position: string;
        is_active: boolean;
        service_ids: number[];
        avatar_file: File | null;
        avatar_url: string;
        work_schedule: WorkSchedule;
    }>({
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        position: employee.position || '',
        is_active: employee.active,
        service_ids: employee.services.map((s) => s.id),
        avatar_file: null,
        avatar_url: GENERIC_AVATAR_URL,
        work_schedule: employee.work_schedule,
    });

    const avatarPreviewUrl = useMemo(() => {
        if (data.avatar_file instanceof File) {
            return URL.createObjectURL(data.avatar_file);
        }
        return employee.avatar_url || GENERIC_AVATAR_URL;
    }, [data.avatar_file, employee.avatar_url]);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;

        clearErrors('avatar_file');

        if (file) {
            if (!ALLOWED_FILE_TYPES.includes(file.type)) {
                setError('avatar_file', 'Tipo de archivo no permitido.');
                setData('avatar_file', null);
                return;
            }
            if (file.size > MAX_FILE_SIZE) {
                setError('avatar_file', `El archivo es demasiado grande. El tamaño máximo permitido es ${MAX_FILE_SIZE / (1024 * 1024)} MB.`);
                setData('avatar_file', null);
                return;
            }

            setData('avatar_file', file);
        } else {
            setData('avatar_file', null);
        }
    };

    const addScheduleDay = () => {
        const currentDays = data.work_schedule.map((s) => s.day);
        const nextDay = DIAS_SEMANA.find((d) => !currentDays.includes(d));

        if (nextDay) {
            setData('work_schedule', [...data.work_schedule, { day: nextDay, start: '08:00', end: '17:00' }]);
        }
    };

    const removeScheduleDay = (day: string) => {
        setData(
            'work_schedule',
            data.work_schedule.filter((s) => s.day !== day),
        );
    };

    const handleScheduleChange = (day: string, field: 'start' | 'end', value: string) => {
        setData(
            'work_schedule',
            data.work_schedule.map((s) => (s.day === day ? { ...s, [field]: value } : s)),
        );
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('employees.update', employee.id), {
            forceFormData: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar: ${employee.name}`} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <CardTitle>Editar Empleado</CardTitle>
                        <CardDescription>Actualiza los campos necesarios para este empleado.</CardDescription>
                    </CardHeader>
                    <form onSubmit={submit}>
                        <CardContent className="space-y-6">
                            {/* Avatar */}
                            <div>
                                <Label htmlFor="avatar_url">Cambiar Avatar</Label>
                                <Input type="file" id="avatar_url" accept="image/*" onChange={handleAvatarChange} />
                                <div className="mt-4 flex items-center space-x-3">
                                    <img
                                        src={avatarPreviewUrl}
                                        alt="Avatar actual"
                                        className="h-24 w-24 rounded-full border-2 border-gray-300 object-cover"
                                    />
                                </div>
                                {errors.avatar_url && <p className="text-sm text-red-600">{errors.avatar_url}</p>}
                            </div>

                            {/* Info personal */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <Label>Nombre</Label>
                                    <Input value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                    {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                                </div>
                                <div>
                                    <Label>Email</Label>
                                    <Input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                                    {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                                </div>
                                <div>
                                    <Label>Teléfono</Label>
                                    <Input value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                                    {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
                                </div>
                            </div>

                            {/* Detalles laborales */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <Label>Puesto</Label>
                                    <Input value={data.position} onChange={(e) => setData('position', e.target.value)} />
                                    {errors.position && <p className="text-sm text-red-600">{errors.position}</p>}
                                </div>
                                <div className="flex items-center space-x-2 self-end">
                                    <Checkbox id="is_active" checked={data.is_active} onCheckedChange={(v) => setData('is_active', !!v)} />
                                    <Label htmlFor="is_active">Empleado Activo</Label>
                                </div>
                            </div>

                            {/* Horario */}
                            <fieldset className="rounded-lg border p-4">
                                <legend className="px-2 text-sm font-medium text-gray-900 dark:text-white">Horarios de trabajo por día</legend>
                                <div className="space-y-3 pt-2">
                                    {data.work_schedule.map((s) => (
                                        <div key={s.day} className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-2 text-sm">
                                            <span className="w-24 font-medium capitalize">{s.day}</span>
                                            <Input
                                                type="time"
                                                value={s.start}
                                                className="h-8 w-28 text-sm"
                                                onChange={(e) => handleScheduleChange(s.day, 'start', e.target.value)}
                                            />
                                            <Input
                                                type="time"
                                                value={s.end}
                                                className="h-8 w-28 text-sm"
                                                onChange={(e) => handleScheduleChange(s.day, 'end', e.target.value)}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeScheduleDay(s.day)}
                                                className="h-6 w-6 text-red-500 hover:text-red-700"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    className="h-4 w-4"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </Button>
                                        </div>
                                    ))}
                                    <Button type="button" variant="outline" onClick={addScheduleDay} className="w-full">
                                        + Agregar día
                                    </Button>
                                </div>
                            </fieldset>

                            {/* Servicios */}
                            <div>
                                <Label>Servicios</Label>
                                <select
                                    multiple
                                    className="mt-1 block h-32 w-full rounded-md border border-gray-300 bg-white p-2 dark:bg-gray-800 dark:text-white"
                                    value={data.service_ids.map(String)}
                                    onChange={(e) => {
                                        const selected = Array.from(e.target.selectedOptions).map((o) => parseInt(o.value));
                                        setData('service_ids', selected);
                                    }}
                                >
                                    {services.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.service_ids && <p className="text-sm text-red-600">{errors.service_ids}</p>}
                            </div>
                        </CardContent>

                        <CardFooter className="flex justify-end border-t p-6">
                            <Link
                                href={route('employees.show', { employee: employee.id })}
                                className="inline-flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                                Cancelar
                            </Link>
                            <Button className="ms-3" disabled={processing} type="submit">
                                Actualizar Empleado
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
