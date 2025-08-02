// resources/js/Pages/Appointments/Index.tsx
'use client';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { DataTable } from '@/components/data-table'; // Asumiendo DataTable es genérico
import { Button } from '@/components/ui/button';
import { Appointment, columns } from '@/pages/Appointments/columns'; // Importa las columnas y el tipo Appointment
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Citas',
        href: '/appointments', // Ruta base para citas
    },
];

interface AppointmentsPageProps {
    appointments: {
        // La prop ahora es 'appointments'
        data: Appointment[]; // El array de citas
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
}

export default function Index({ appointments }: AppointmentsPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Citas" />
            <div className="container mx-auto mt-5 flex justify-end">
                <Link href={route('appointments.create')}>
                    {' '}
                    {/* Ruta para crear una nueva cita */}
                    <Button variant="default">
                        <Plus className="mr-2 h-4 w-4" />
                        Crear Cita
                    </Button>
                </Link>
            </div>
            <div className="container mx-auto py-5">
                {/* Pasa las columnas de citas y los datos de citas */}
                <DataTable columns={columns} data={appointments.data} pagination={appointments} />
            </div>
        </AppLayout>
    );
}
