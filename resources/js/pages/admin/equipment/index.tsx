import { Head, Link, router } from '@inertiajs/react';
import { Edit2, Plus, Trash2, AlertTriangle } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { create as createRoute, destroy as destroyRoute, edit as editRoute } from '@/routes/admin/equipment';

interface EquipmentItem {
    id: string;
    name: string;
    slug: string;
    capacity: string;
    capacityNum: number;
    type: string;
    typeName: string;
    maxBoomLength: string;
    maxHookHeight: string;
    imageUrl: string;
}

interface AdminEquipmentIndexProps {
    equipment: EquipmentItem[];
}

export default function AdminEquipmentIndex({ equipment = [] }: AdminEquipmentIndexProps) {
    const [deleteId, setDeleteId] = React.useState<string | null>(null);
    const [isDeleting, setIsDeleting] = React.useState(false);

    const handleDelete = () => {
        if (!deleteId) return;

        setIsDeleting(true);
        router.delete(destroyRoute.url(deleteId), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteId(null);
                setIsDeleting(false);
            },
            onError: () => {
                setIsDeleting(false);
            },
        });
    };

    return (
        <>
            <Head title="Manage Equipment" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Equipment Lineup</h1>
                        <p className="text-muted-foreground mt-1">
                            Create, update, and manage the fleet equipment items and technical specifications.
                        </p>
                    </div>
                    <div>
                        <Button asChild className="flex items-center gap-2">
                            <Link href={createRoute.url()}>
                                <Plus className="size-4" />
                                <span>Add Equipment</span>
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card className="border-border/60 bg-card/50 backdrop-blur-xs">
                    <CardHeader className="pb-4">
                        <CardTitle>Fleet List</CardTitle>
                        <CardDescription>
                            Showing all {equipment.length} registered machinery classes.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {equipment.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="rounded-full bg-muted p-4 text-muted-foreground">
                                    <AlertTriangle className="size-8" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold">No equipment found</h3>
                                <p className="text-muted-foreground mt-2 max-w-sm">
                                    Get started by adding a new crane class to the lineup database.
</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-border/40 text-muted-foreground font-medium">
                                            <th className="pb-3 pr-4 font-semibold">Photo</th>
                                            <th className="pb-3 px-4 font-semibold">ID</th>
                                            <th className="pb-3 px-4 font-semibold">Name</th>
                                            <th className="pb-3 px-4 font-semibold">Class</th>
                                            <th className="pb-3 px-4 font-semibold">Type</th>
                                            <th className="pb-3 pl-4 text-right font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/40">
                                        {equipment.map((item) => (
                                            <tr key={item.id} className="group hover:bg-muted/30 transition-colors">
                                                <td className="py-4 pr-4">
                                                    <div className="w-20 aspect-video overflow-hidden rounded-md border border-border/60 bg-muted">
                                                        <img
                                                            src={item.imageUrl}
                                                            alt={item.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 font-mono text-xs font-semibold text-muted-foreground">
                                                    {item.id}
                                                </td>
                                                <td className="py-4 px-4 font-semibold text-foreground">
                                                    {item.name}
                                                </td>
                                                <td className="py-4 px-4">
                                                    <span className="inline-flex items-center rounded-md bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                                                        {item.capacity}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-muted-foreground">
                                                    {item.typeName}
                                                </td>
                                                <td className="py-4 pl-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            asChild
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                                        >
                                                            <Link href={editRoute.url(item.id)}>
                                                                <Edit2 className="size-4" />
                                                                <span className="sr-only">Edit</span>
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                            onClick={() => setDeleteId(item.id)}
                                                        >
                                                            <Trash2 className="size-4" />
                                                            <span className="sr-only">Delete</span>
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive">
                            <AlertTriangle className="size-5" />
                            <span>Confirm Deletion</span>
                        </DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this equipment class? This will permanently remove the record and any associated image assets. This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="ghost" onClick={() => setDeleteId(null)} disabled={isDeleting}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                            {isDeleting ? 'Deleting...' : 'Delete Equipment'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminEquipmentIndex.layout = (page: React.ReactNode) => {
    return (
        <AppLayout
            breadcrumbs={[
                {
                    title: 'Dashboard',
                    href: '/dashboard',
                },
                {
                    title: 'Equipment',
                    href: '/admin/equipment',
                },
            ]}
        >
            {page}
        </AppLayout>
    );
};
