import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Employee } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Badge, Scissors } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Empleados',
        href: '/employees',
    },
];

interface EmployeesPageProps {
    employees: {
        data: Employee[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
}

export default function Index({ employees }: EmployeesPageProps) {
    const { post } = useForm({});

    //Función para formatear la hora a 12h
    const formatTime12h = (time24: string) => {
        if (!time24) return '';
        const [hours, minutes] = time24.split(':');
        const h = parseInt(hours, 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12; // convert 0 to 12
        return `${String(h12).padStart(2, '0')}:${minutes} ${ampm}`;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Empleados" />
            <div className="container mx-auto space-y-6 py-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Nuestros Empleados</h1>
                        <p className="text-muted-foreground">Conoce al equipo de profesionales.</p>
                    </div>
                    <Link href={route('employees.create')}>
                        <Button variant="default">Agregar Empleado</Button>
                    </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {employees.data.map((employee: Employee) => (
                        <Card key={employee.id} className="relative flex flex-col text-center transition-shadow hover:shadow-lg">
                            {/* INICIO DE CAMBIO: Insignia para el estado 'active' */}
                            <Badge
                                className={`absolute top-4 right-4 ${
                                    employee.active ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-gray-400 hover:bg-gray-500'
                                } text-white`}
                            >
                                {employee.active ? 'Activo' : 'Inactivo'}
                            </Badge>
                            {/* FIN DE CAMBIO */}
                            <CardHeader className="items-center">
                                {/* CAMBIO: La URL del avatar ya no es opcional */}
                                <img
                                    src={employee.avatar_url}
                                    alt={employee.name}
                                    className="mb-4 h-24 w-24 rounded-full border-4 border-slate-200 object-cover dark:border-slate-700"
                                    onError={(e) => {
                                        // Fallback por si la imagen no se carga
                                        e.currentTarget.src = `https://placehold.co/150x150/cccccc/333333?text=${employee.name.charAt(0)}`;
                                    }}
                                />
                                <CardTitle>{employee.name}</CardTitle>
                                <CardDescription className="flex items-center justify-center pt-1">
                                    <Scissors className="mr-2 h-4 w-4" /> {employee.position}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-grow flex-col justify-end">
                                {/* CAMBIO: El horario de trabajo ya no es opcional */}
                                <h4 className="mb-2 text-left text-sm font-semibold">Horario semanal</h4>
                                <div className="space-y-1 rounded-lg bg-gray-50 p-3 text-left text-sm dark:bg-slate-800/50">
                                    {employee.work_schedule.map((schedule, index) => (
                                        <p key={index}>
                                            <span className="font-medium">{schedule.day}:</span> {formatTime12h(schedule.start)} -{' '}
                                            {formatTime12h(schedule.end)}
                                        </p>
                                    ))}
                                </div>
                                <div className="mt-4 flex justify-center gap-2">
                                    <Link href={route('employees.show', employee.id)}>
                                        <Button variant="outline" size="sm">
                                            Ver
                                        </Button>
                                    </Link>
                                    <Link href={route('employees.edit', employee.id)}>
                                        <Button variant="outline" size="sm">
                                            Editar
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => {
                                            if (confirm('¿Estás seguro de que quieres eliminar a este empleado?')) {
                                                post(route('employees.destroy', employee.id), {
                                                    method: 'delete',
                                                    onSuccess: () => {
                                                        // Opcional: Inertia recargará la página automáticamente.
                                                    },
                                                    onError: (errors) => {
                                                        console.error('Error al eliminar:', errors);
                                                        alert('Hubo un error al eliminar el empleado.');
                                                    },
                                                });
                                            }
                                        }}
                                    >
                                        Eliminar
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
