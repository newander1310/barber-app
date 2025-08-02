// resources/js/Pages/Employees/Create.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { type WorkSchedule } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import React, { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from '@inertiajs/react';

// Definimos los breadcrumbs para la navegación
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Empleados',
        href: '/employees',
    },
    {
        title: 'Crear Empleado',
        href: '/employees/create',
    },
];

/**
 * URL para el avatar genérico. Se usará cuando no haya una imagen seleccionada.
 */
const GENERIC_AVATAR_URL = '/storage/avatars/avatar-default.webp';

// Días de la semana para el selector de horarios
const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

// Definimos la interfaz para las props del componente, incluyendo los servicios
interface CreateEmployeeFormProps {
    services: Array<{ id: number; name: string }>; // Lista de todos los servicios disponibles
}

// Constantes para la validación de archivos del avatar
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB en bytes
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

export default function CreateUserForm({ services }: CreateEmployeeFormProps) {
    // Definimos la estructura de datos del formulario con tipado
    const { data, setData, post, processing, errors, clearErrors, setError } = useForm<{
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
        name: '',
        email: '',
        phone: '',
        position: '',
        is_active: true,
        service_ids: [],
        avatar_file: null,
        avatar_url: GENERIC_AVATAR_URL,
        work_schedule: [],
    });

    /**
     * Usa `useMemo` para evitar que la URL del avatar se recalcule innecesariamente.
     * Si hay un archivo en `data.avatar_url`, crea una URL de objeto, de lo contrario,
     * usa la URL del avatar genérico.
     */
    const avatarPreviewUrl = useMemo(() => {
        if (data.avatar_file instanceof File) {
            return URL.createObjectURL(data.avatar_file);
        }
        return GENERIC_AVATAR_URL;
    }, [data.avatar_file]);

    /**
     * Maneja el cambio de archivo para el avatar, validando tamaño y tipo.
     * @param e El evento de cambio del input de archivo.
     */
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;

        clearErrors('avatar_file'); // Limpiar errores previos del avatar

        if (file) {
            // Validar tipo de archivo
            if (!ALLOWED_FILE_TYPES.includes(file.type)) {
                setError('avatar_file', 'Tipo de archivo no permitido. Solo se aceptan imágenes (JPG, PNG, GIF, WEBP).');
                setData('avatar_file', null);
                e.target.value = '';
                return;
            }

            // Validar tamaño de archivo
            if (file.size > MAX_FILE_SIZE) {
                setError('avatar_file', `El archivo es demasiado grande. El tamaño máximo permitido es ${MAX_FILE_SIZE / (1024 * 1024)} MB.`);
                setData('avatar_file', null);
                e.target.value = '';
                return;
            }

            setData('avatar_file', file);
        } else {
            setData('avatar_file', null);
        }
    };

    /**
     * Agrega un nuevo día a la lista de horarios de trabajo.
     */
    const addScheduleDay = () => {
        const currentDays = data.work_schedule.map((s) => s.day);
        const nextDayIndex = DIAS_SEMANA.findIndex((day) => !currentDays.includes(day));

        if (nextDayIndex !== -1) {
            const nextDay = DIAS_SEMANA[nextDayIndex];
            setData('work_schedule', [
                ...data.work_schedule,
                {
                    day: nextDay,
                    start: '08:00',
                    end: '17:00',
                },
            ]);
        }
    };

    /**
     * Elimina un día de la lista de horarios de trabajo.
     * @param day El día a eliminar.
     */
    const removeScheduleDay = (day: string) => {
        setData(
            'work_schedule',
            data.work_schedule.filter((schedule) => schedule.day !== day),
        );
    };
    /**
     * Maneja el cambio en los inputs de horarios.
     * @param day El día que se está modificando.
     * @param timeType El tipo de turno ('morning' o 'afternoon').
     * @param timeSlot El slot de tiempo ('start' o 'end').
     * @param value El nuevo valor del input.
     */
    const handleScheduleChange = (day: string, field: 'start' | 'end', value: string) => {
        setData(
            'work_schedule',
            data.work_schedule.map((schedule) =>
                schedule.day === day
                    ? {
                          ...schedule,
                          [field]: value,
                      }
                    : schedule,
            ),
        );
    };
    /**
     * Maneja el envío del formulario.
     * @param e El evento de envío del formulario.
     */
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // Enviamos el formulario al endpoint de almacenamiento con Inertia
        post(route('employees.store'), { forceFormData: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={'Crear Empleado'} />
            <div className="container mx-auto py-10">
                <Card className="mx-auto max-w-4xl">
                    <CardHeader>
                        <CardTitle>Crear Nuevo Empleado</CardTitle>
                        <CardDescription>Complete el siguiente formulario para agregar un nuevo empleado a la base de datos.</CardDescription>
                    </CardHeader>
                    <form onSubmit={submit}>
                        <CardContent className="space-y-6">
                            {/* Sección de Avatar */}
                            <div>
                                <Label htmlFor="avatar_url">Subir Avatar (Opcional)</Label>
                                <Input
                                    type="file"
                                    id="avatar_url"
                                    name="avatar_url"
                                    className="mt-2 block w-full"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                                <div className="mt-4 flex items-center space-x-3">
                                    <img
                                        src={avatarPreviewUrl}
                                        alt="Vista previa del avatar"
                                        className="h-24 w-24 rounded-full border-2 border-gray-300 object-cover"
                                    />
                                </div>
                                {errors.avatar_url && <p className="mt-1 text-sm text-red-600">{errors.avatar_url}</p>}
                            </div>

                            {/* Sección de Información Personal */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <Label htmlFor="create_name">Nombre</Label>
                                    <Input
                                        id="create_name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="create_email">Email</Label>
                                    <Input
                                        id="create_email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="create_phone">Teléfono</Label>
                                    <Input
                                        id="create_phone"
                                        type="tel"
                                        name="phone"
                                        value={data.phone}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('phone', e.target.value)}
                                    />
                                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                                </div>
                            </div>

                            {/* Sección de Detalles de Empleo */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <Label htmlFor="create_position">Puesto</Label>
                                    <Input
                                        id="create_position"
                                        type="text"
                                        name="position"
                                        value={data.position}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('position', e.target.value)}
                                    />
                                    {errors.position && <p className="mt-1 text-sm text-red-600">{errors.position}</p>}
                                </div>
                                {/* Nuevo campo de estado del empleado */}
                                <div className="flex items-center space-x-2 self-end">
                                    <Checkbox
                                        id="create_is_active"
                                        name="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) => setData('is_active', !!checked)}
                                    />
                                    <Label htmlFor="create_is_active">Empleado Activo</Label>
                                    {errors.is_active && <p className="mt-1 text-sm text-red-600">{errors.is_active}</p>}
                                </div>
                            </div>

                            {/* Campos para el Horario de Trabajo */}
                            <fieldset className="rounded-lg border border-gray-300 p-4 dark:border-slate-600">
                                <legend className="px-2 text-sm font-medium text-gray-900 dark:text-white">Horarios de trabajo por día</legend>

                                <div className="space-y-4 pt-2">
                                    {data.work_schedule.map((schedule) => (
                                        <div
                                            key={schedule.day}
                                            className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-2 text-sm"
                                        >
                                            <div className="w-24 font-medium capitalize">{schedule.day}</div>

                                            <div className="flex items-center gap-1">
                                                <Label htmlFor={`start-${schedule.day}`} className="sr-only">
                                                    Inicio
                                                </Label>
                                                <Input
                                                    type="time"
                                                    id={`start-${schedule.day}`}
                                                    name={`start-${schedule.day}`}
                                                    value={schedule.start}
                                                    onChange={(e) => handleScheduleChange(schedule.day, 'start', e.target.value)}
                                                    required
                                                    className="h-8 w-28 px-2 text-sm"
                                                />
                                            </div>

                                            <div className="flex items-center gap-1">
                                                <Label htmlFor={`end-${schedule.day}`} className="sr-only">
                                                    Fin
                                                </Label>
                                                <Input
                                                    type="time"
                                                    id={`end-${schedule.day}`}
                                                    name={`end-${schedule.day}`}
                                                    value={schedule.end}
                                                    onChange={(e) => handleScheduleChange(schedule.day, 'end', e.target.value)}
                                                    required
                                                    className="h-8 w-28 px-2 text-sm"
                                                />
                                            </div>

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeScheduleDay(schedule.day)}
                                                className="h-6 w-6 text-red-500 hover:text-red-700"
                                                aria-label={`Eliminar horario de ${schedule.day}`}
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

                                    <Button type="button" variant="outline" className="w-full" onClick={addScheduleDay}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="mr-2 h-4 w-4"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                        </svg>
                                        Agregar día
                                    </Button>
                                </div>
                            </fieldset>

                            {/* Campo para seleccionar Servicios */}
                            <div>
                                <Label htmlFor="service_ids">Servicios que ofrece</Label>
                                <select
                                    id="service_ids"
                                    name="service_ids[]"
                                    multiple
                                    value={data.service_ids.map(String)}
                                    className="focus:ring-opacity-50 mt-1 block h-32 w-full rounded-md border border-gray-300 bg-white p-2 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                    onChange={(e) => {
                                        const selectedOptions = Array.from(e.target.selectedOptions).map((option) => parseInt(option.value, 10));
                                        setData('service_ids', selectedOptions);
                                    }}
                                >
                                    <option value="" disabled>
                                        Seleccione uno o más servicios
                                    </option>
                                    {services.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.service_ids && <p className="mt-1 text-sm text-red-600">{errors.service_ids}</p>}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end border-t p-6">
                            <Link
                                href={route('employees.index')}
                                className="inline-flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100"
                            >
                                Cancelar
                            </Link>
                            <Button className="ms-3" disabled={processing} type="submit">
                                Crear Empleado
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
