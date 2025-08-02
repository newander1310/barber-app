import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import { DataTable } from '@/components/data-table';
import { columns, User } from '@/pages/Users/columns';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Usuarios',
        href: '/users',
    },
];

interface UsersPageProps {
    users: {
        data: User[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
}

export default function Index({ users }: UsersPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Usuarios" />
            <div className="container mx-auto py-10">
                <DataTable columns={columns} data={users.data} pagination={users} />
            </div>
        </AppLayout>
    );
}
