import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, X, Upload, Sparkles, Trash2, GripVertical } from 'lucide-react';
import * as React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    horizontalListSortingStrategy,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { index as indexRoute } from '@/routes/admin/equipment';

const CRANE_TYPES = [
    { value: 'truck-crane', label: 'Truck Crane' },
    { value: 'rough-terrain', label: 'Rough Terrain' },
    { value: 'all-terrain', label: 'All Terrain' },
    { value: 'heavy-lift', label: 'Heavy Lift' },
];

function SortableTag({ tag, onRemove }: { tag: string; onRemove: () => void }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: tag });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 10 : 'auto',
    };

    return (
        <span
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary cursor-grab active:cursor-grabbing select-none"
        >
            <span>{tag}</span>
            <button
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove();
                }}
                className="hover:bg-primary/20 rounded-full p-0.5 cursor-pointer transition-colors"
            >
                <X className="size-3" />
            </button>
        </span>
    );
}

interface SpecItem {
    id: string;
    key: string;
    value: string;
}

function SortableSpecItem({ spec, onRemove }: { spec: SpecItem; onRemove: () => void }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: spec.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 10 : 'auto',
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="flex justify-between items-center py-2.5 text-sm border-b border-border/40 last:border-b-0 px-2 rounded-md bg-card/20 hover:bg-card/40 transition-colors"
        >
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    {...attributes}
                    {...listeners}
                    className="p-1 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing rounded hover:bg-muted"
                >
                    <GripVertical className="size-4" />
                </button>
                <span className="font-medium text-muted-foreground">{spec.key}</span>
            </div>
            <div className="flex items-center gap-4">
                <span className="font-semibold text-foreground">{spec.value}</span>
                <button
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onRemove();
                    }}
                    className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                >
                    <X className="size-4" />
                </button>
            </div>
        </div>
    );
}

interface EditEquipmentProps {
    equipment: {
        id: string;
        name: string;
        slug: string;
        capacity: string;
        capacityNum: number;
        type: string;
        typeName: string;
        maxBoomLength: string;
        maxHookHeight: string;
        description: string;
        bestFor: string[];
        specs: { id: string; key: string; value: string }[];
        imageUrl: string;
    };
}

export default function EditEquipment({ equipment }: EditEquipmentProps) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put', // Method spoofing for file uploads with PUT
        name: equipment.name,
        slug: equipment.slug,
        capacity: equipment.capacity,
        capacityNum: equipment.capacityNum,
        type: equipment.type,
        typeName: equipment.typeName,
        maxBoomLength: equipment.maxBoomLength,
        maxHookHeight: equipment.maxHookHeight,
        description: equipment.description || '',
        bestFor: equipment.bestFor || [],
        specs: (equipment.specs || []) as { id: string; key: string; value: string }[],
        image: null as File | null,
    });

    const [isDragActive, setIsDragActive] = React.useState(false);
    const [imagePreview, setImagePreview] = React.useState<string | null>(equipment.imageUrl || null);
    const [newTag, setNewTag] = React.useState('');
    const [specKey, setSpecKey] = React.useState('');
    const [specVal, setSpecVal] = React.useState('');
    const [isSlugManual, setIsSlugManual] = React.useState(true);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEndTags = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            const oldIndex = data.bestFor.indexOf(active.id as string);
            const newIndex = data.bestFor.indexOf(over.id as string);
            setData('bestFor', arrayMove(data.bestFor, oldIndex, newIndex));
        }
    };

    const handleDragEndSpecs = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            const oldIndex = data.specs.findIndex((s) => s.id === active.id);
            const newIndex = data.specs.findIndex((s) => s.id === over.id);
            setData('specs', arrayMove(data.specs, oldIndex, newIndex));
        }
    };

    const slugify = (text: string) => {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-') // Replace spaces with -
            .replace(/[^\w\-]+/g, '') // Remove all non-word chars
            .replace(/\-\-+/g, '-'); // Replace multiple - with single -
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setData((prev) => {
            const updated = { ...prev, name: val };
            if (!isSlugManual) {
                updated.slug = slugify(val);
            }
            return updated;
        });
    };

    const handleTypeChange = (value: string) => {
        const typeObj = CRANE_TYPES.find((t) => t.value === value);
        setData((prev) => ({
            ...prev,
            type: value,
            typeName: typeObj ? typeObj.label : '',
        }));
    };

    // Tag Operations
    const addTag = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && newTag.trim()) {
            e.preventDefault();
            if (!data.bestFor.includes(newTag.trim())) {
                setData('bestFor', [...data.bestFor, newTag.trim()]);
            }
            setNewTag('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setData('bestFor', data.bestFor.filter((t) => t !== tagToRemove));
    };

    // Specs Operations
    const addSpec = (e: React.MouseEvent) => {
        e.preventDefault();
        if (specKey.trim() && specVal.trim()) {
            setData('specs', [
                ...data.specs,
                {
                    id: `spec-${Math.random().toString(36).substring(2, 9)}`,
                    key: specKey.trim(),
                    value: specVal.trim(),
                },
            ]);
            setSpecKey('');
            setSpecVal('');
        }
    };

    const removeSpec = (idToRemove: string) => {
        setData('specs', data.specs.filter((s) => s.id !== idToRemove));
    };

    // Drag and Drop Uploader
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragActive(true);
        } else if (e.type === 'dragleave') {
            setIsDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                setData('image', file);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const clearImage = () => {
        setData('image', null);
        setImagePreview(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Post to the update URL, but with _method: 'put' spoofing
        post(`/admin/equipment/${equipment.id}`, {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title={`Edit Equipment: ${equipment.name}`} />

            <div className="w-full space-y-6 p-6">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                        <a href={indexRoute.url()}>
                            <ArrowLeft className="size-4" />
                            <span className="sr-only">Back</span>
                        </a>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Edit Equipment</h1>
                        <p className="text-muted-foreground mt-1">Update specifications and information for {equipment.name}.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Left Column: Form Fields */}
                        <div className="space-y-6 md:col-span-2">
                            <Card className="border-border/60 bg-card/50 backdrop-blur-xs">
                                <CardHeader>
                                    <CardTitle>Basic Information</CardTitle>
                                    <CardDescription>Update identity and classification details.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Equipment Name</Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={handleNameChange}
                                            required
                                            placeholder="e.g. Kato NK-200H"
                                        />
                                        {errors.name && <span className="text-xs text-destructive">{errors.name}</span>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="id">Equipment ID (Immutable Key)</Label>
                                            <Input
                                                id="id"
                                                value={equipment.id}
                                                disabled
                                                className="bg-muted/50 cursor-not-allowed font-mono text-xs font-semibold"
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="slug">Slug (URL identifier)</Label>
                                            <Input
                                                id="slug"
                                                value={data.slug}
                                                onChange={(e) => {
                                                    setIsSlugManual(true);
                                                    setData('slug', e.target.value);
                                                }}
                                                required
                                                placeholder="e.g. kato-nk-200h"
                                            />
                                            {errors.slug && <span className="text-xs text-destructive">{errors.slug}</span>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="capacity">Capacity (Text)</Label>
                                            <Input
                                                id="capacity"
                                                value={data.capacity}
                                                onChange={(e) => setData('capacity', e.target.value)}
                                                required
                                                placeholder="e.g. 20-Ton Class"
                                            />
                                            {errors.capacity && <span className="text-xs text-destructive">{errors.capacity}</span>}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="capacityNum">Capacity (Numeric Tons)</Label>
                                            <Input
                                                id="capacityNum"
                                                type="number"
                                                value={data.capacityNum}
                                                onChange={(e) => setData('capacityNum', parseInt(e.target.value) || 0)}
                                                required
                                                placeholder="e.g. 20"
                                            />
                                            {errors.capacityNum && <span className="text-xs text-destructive">{errors.capacityNum}</span>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="type">Category Type</Label>
                                            <Select onValueChange={handleTypeChange} value={data.type}>
                                                <SelectTrigger id="type">
                                                    <SelectValue placeholder="Select type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {CRANE_TYPES.map((t) => (
                                                        <SelectItem key={t.value} value={t.value}>
                                                            {t.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {errors.type && <span className="text-xs text-destructive">{errors.type}</span>}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="typeName">Type Display Name</Label>
                                            <Input
                                                id="typeName"
                                                value={data.typeName}
                                                onChange={(e) => setData('typeName', e.target.value)}
                                                required
                                                placeholder="e.g. Truck Crane"
                                            />
                                            {errors.typeName && <span className="text-xs text-destructive">{errors.typeName}</span>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="maxBoomLength">Max Boom Length</Label>
                                            <Input
                                                id="maxBoomLength"
                                                value={data.maxBoomLength}
                                                onChange={(e) => setData('maxBoomLength', e.target.value)}
                                                required
                                                placeholder="e.g. 30.0m"
                                            />
                                            {errors.maxBoomLength && <span className="text-xs text-destructive">{errors.maxBoomLength}</span>}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="maxHookHeight">Max Hook Height</Label>
                                            <Input
                                                id="maxHookHeight"
                                                value={data.maxHookHeight}
                                                onChange={(e) => setData('maxHookHeight', e.target.value)}
                                                required
                                                placeholder="e.g. 29.5m"
                                            />
                                            {errors.maxHookHeight && <span className="text-xs text-destructive">{errors.maxHookHeight}</span>}
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="description">Description</Label>
                                        <textarea
                                            id="description"
                                            rows={4}
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] flex w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] disabled:opacity-50"
                                            placeholder="Write brief description of the crane..."
                                        />
                                        {errors.description && <span className="text-xs text-destructive">{errors.description}</span>}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Best For Tags Card */}
                            <Card className="border-border/60 bg-card/50 backdrop-blur-xs">
                                <CardHeader>
                                    <CardTitle>Recommended Operations</CardTitle>
                                    <CardDescription>Add and reorder operation cases where this crane is best suited.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="newTag">Operation Tags (Press Enter to add)</Label>
                                        <Input
                                            id="newTag"
                                            value={newTag}
                                            onChange={(e) => setNewTag(e.target.value)}
                                            onKeyDown={addTag}
                                            placeholder="e.g. Rough terrain lifting"
                                        />
                                        {errors.bestFor && <span className="text-xs text-destructive">{errors.bestFor}</span>}
                                    </div>
                                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndTags}>
                                        <SortableContext items={data.bestFor} strategy={horizontalListSortingStrategy}>
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {data.bestFor.length === 0 ? (
                                                    <span className="text-xs text-muted-foreground italic">No tags added yet. (Drag to reorder)</span>
                                                ) : (
                                                    data.bestFor.map((tag) => (
                                                        <SortableTag
                                                            key={tag}
                                                            tag={tag}
                                                            onRemove={() => removeTag(tag)}
                                                        />
                                                    ))
                                                )}
                                            </div>
                                        </SortableContext>
                                    </DndContext>
                                </CardContent>
                            </Card>

                            {/* Custom Technical Specs Card */}
                            <Card className="border-border/60 bg-card/50 backdrop-blur-xs">
                                <CardHeader>
                                    <CardTitle>Technical Specs Table</CardTitle>
                                    <CardDescription>Add and reorder mechanical details or other technical information.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="flex-1 grid gap-2">
                                            <Label htmlFor="specKey">Spec Key</Label>
                                            <Input
                                                id="specKey"
                                                value={specKey}
                                                onChange={(e) => setSpecKey(e.target.value)}
                                                placeholder="e.g. Engine Model"
                                            />
                                        </div>
                                        <div className="flex-1 grid gap-2">
                                            <Label htmlFor="specVal">Spec Value</Label>
                                            <Input
                                                id="specVal"
                                                value={specVal}
                                                onChange={(e) => setSpecVal(e.target.value)}
                                                placeholder="e.g. Mitsubishi 6D22"
                                            />
                                        </div>
                                        <div className="flex items-end">
                                            <Button type="button" onClick={addSpec} className="h-9">
                                                <Plus className="size-4 mr-2" />
                                                <span>Add Spec</span>
                                            </Button>
                                        </div>
                                    </div>
                                    
                                    <div className="pt-4 border-t border-border/40">
                                        {data.specs.length === 0 ? (
                                            <p className="text-xs text-muted-foreground italic text-center py-4">No custom specs added yet.</p>
                                        ) : (
                                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEndSpecs}>
                                                <SortableContext items={data.specs.map(s => s.id)} strategy={verticalListSortingStrategy}>
                                                    <div className="divide-y divide-border/40">
                                                        {data.specs.map((spec) => (
                                                            <SortableSpecItem
                                                                key={spec.id}
                                                                spec={spec}
                                                                onRemove={() => removeSpec(spec.id)}
                                                            />
                                                        ))}
                                                    </div>
                                                </SortableContext>
                                            </DndContext>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column: Image Uploader */}
                        <div className="space-y-6">
                            <Card className="border-border/60 bg-card/50 backdrop-blur-xs">
                                <CardHeader>
                                    <CardTitle>Machinery Photo</CardTitle>
                                    <CardDescription>Drag a new photo here to update or replace the existing image.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div
                                        onDragEnter={handleDrag}
                                        onDragOver={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDrop={handleDrop}
                                        className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
                                            isDragActive
                                                ? 'border-primary bg-primary/5 scale-[0.99]'
                                                : imagePreview
                                                ? 'border-border bg-card'
                                                : 'border-border/80 hover:border-primary/60 hover:bg-muted/30'
                                        }`}
                                    >
                                        <input
                                            type="file"
                                            id="file-uploader"
                                            onChange={handleFileChange}
                                            accept="image/*"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />

                                        {imagePreview ? (
                                            <div className="w-full space-y-4">
                                                <div className="w-full aspect-video overflow-hidden rounded-lg border border-border/60">
                                                    <img
                                                        src={imagePreview}
                                                        alt="Preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                    <span className="truncate max-w-[180px]">{data.image ? data.image.name : 'Current Image'}</span>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            clearImage();
                                                        }}
                                                        className="text-destructive hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                                                    >
                                                        <Trash2 className="size-3" />
                                                        <span>Remove</span>
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="rounded-full bg-primary/10 p-3 text-primary mb-3">
                                                    <Upload className="size-6 animate-pulse" />
                                                </div>
                                                <h4 className="text-sm font-semibold">Drag and drop file</h4>
                                                <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                                                    Click to browse files. Accepts JPG, PNG or WEBP up to 10MB.
                                                </p>
                                            </>
                                        )}
                                    </div>
                                    {errors.image && <span className="text-xs text-destructive block mt-1">{errors.image}</span>}
                                </CardContent>
                            </Card>

                            {/* Help Box */}
                            <Card className="border-primary/20 bg-primary/5">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                                        <Sparkles className="size-4 text-primary" />
                                        <span>Pro-Tip</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        The Spatie MediaLibrary handles asset conversion automatically, creating high-definition and low-resolution thumbnails in modern `.webp` formats.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Form Submission Actions */}
                    <div className="flex items-center justify-end gap-3 pt-6 border-t border-border/40">
                        <Button variant="ghost" asChild disabled={processing}>
                            <a href={indexRoute.url()}>Cancel</a>
                        </Button>
                        <Button type="submit" disabled={processing} className="shadow-md">
                            {processing ? 'Saving...' : 'Update Equipment'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

EditEquipment.layout = (page: React.ReactNode) => {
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
                {
                    title: 'Edit',
                    href: '#',
                },
            ]}
        >
            {page}
        </AppLayout>
    );
};
