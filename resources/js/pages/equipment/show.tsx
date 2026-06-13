import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import {
    ArrowLeft,
    Check,
    Compass,
    FileText,
    Phone,
    Shield,
    Truck,
    Wrench,
    X,
} from 'lucide-react';
import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import Wrapper from '@/components/ui/wrapper';
import MainLayout from '@/layouts/main-layout';
import { contactUs } from '@/routes';
import { index as equipmentIndex } from '@/routes/equipment';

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
    description: string;
    bestFor: string[];
    specs: Record<string, string>;
    imageUrl: string;
}

interface EquipmentShowProps {
    equipment: EquipmentItem;
}

const getCraneIcon = (type: string) => {
    switch (type) {
        case 'truck-crane':
            return <Truck className="size-6 text-primary" />;
        case 'rough-terrain':
            return <Compass className="size-6 text-primary" />;
        case 'all-terrain':
            return <Shield className="size-6 text-primary" />;
        case 'heavy-lift':
            return <Wrench className="size-6 text-primary" />;
        default:
            return <Wrench className="size-6 text-primary" />;
    }
};

export default function EquipmentShow({ equipment }: EquipmentShowProps) {
    const [isZoomed, setIsZoomed] = React.useState(false);

    return (
        <div className="min-h-screen bg-linear-to-b from-background via-background/95 to-secondary/15 pb-24">
            {/* Hero Banner Area */}
            <div className="relative h-[50vh] min-h-85 w-full overflow-hidden bg-muted">
                <img
                    src={equipment.imageUrl}
                    alt={equipment.name}
                    className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />

                {/* Back Link Overlay */}
                <div className="absolute top-8 left-4 z-10 sm:left-8">
                    <Button
                        asChild
                        variant="secondary"
                        className="border border-border/40 bg-background/80 shadow-md backdrop-blur-md hover:bg-background"
                    >
                        <Link
                            href={equipmentIndex.url()}
                            className="flex items-center gap-2"
                        >
                            <ArrowLeft className="size-4" />
                            <span>Back to Lineup</span>
                        </Link>
                    </Button>
                </div>
            </div>

            <Wrapper className="relative z-10 -mt-16">
                {/* Main Header Card */}
                <div className="mb-10 rounded-2xl border border-border/60 bg-card/60 p-6 shadow-xl backdrop-blur-md md:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <span className="font-mono text-xs font-bold tracking-widest text-primary uppercase">
                                {equipment.typeName}
                            </span>
                            <h1 className="font-display mt-1 text-3xl font-black tracking-tight text-foreground uppercase sm:text-4xl">
                                {equipment.name}
                            </h1>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            <Badge
                                variant="secondary"
                                className="px-4 py-1.5 text-sm font-semibold shadow-sm"
                            >
                                {equipment.capacity}
                            </Badge>
                            <Badge
                                variant="outline"
                                className="border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary"
                            >
                                {equipment.capacityNum}t Class
                            </Badge>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Left & Center: Info */}
                    <div className="space-y-8 lg:col-span-2">
                        {/* Description Section */}
                        <div className="space-y-4">
                            <h2 className="font-display border-b border-border/40 pb-2 text-xl font-bold tracking-tight text-foreground uppercase">
                                Overview
                            </h2>
                            <p className="font-sans text-base leading-relaxed text-muted-foreground">
                                {equipment.description}
                            </p>
                        </div>

                        {/* Best For Section */}
                        <div className="space-y-4">
                            <h2 className="font-display border-b border-border/40 pb-2 text-xl font-bold tracking-tight text-foreground uppercase">
                                Recommended Operations
                            </h2>
                            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {equipment.bestFor?.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-3 rounded-xl border border-border/40 bg-card/30 p-4"
                                    >
                                        <div className="mt-0.5 shrink-0 rounded-full bg-primary/15 p-1 text-primary">
                                            <Check className="size-4" />
                                        </div>
                                        <span className="text-sm font-medium text-foreground">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* CTA Consultation Card */}
                        <Card className="relative overflow-hidden border-primary/20 bg-primary/5">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-primary/10 blur-xl" />
                            <CardHeader>
                                <CardTitle className="text-xl font-bold text-foreground">
                                    Need rigging estimation or crane rates?
                                </CardTitle>
                                <CardDescription className="text-sm text-muted-foreground">
                                    Our specialists provide 24/7 technical
                                    rigging consultation and site assessments.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-4">
                                <Button asChild className="shadow-md">
                                    <Link
                                        href={contactUs.url()}
                                        className="flex items-center gap-2"
                                    >
                                        <FileText className="size-4" />
                                        <span>Request Quote</span>
                                    </Link>
                                </Button>
                                <Button asChild variant="outline">
                                    <a
                                        href="tel:0636737500"
                                        className="flex items-center gap-2"
                                    >
                                        <Phone className="size-4" />
                                        <span>Call 063 673 7500</span>
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right: Technical Specifications & Image */}
                    <div className="space-y-6">
                        {/* Crane Image */}
                        <div
                            onClick={() => setIsZoomed(true)}
                            className="mx-auto w-full max-w-[320px] cursor-zoom-in overflow-hidden rounded-xl border border-border/60 bg-card/50 p-2 shadow-md md:max-w-none"
                        >
                            <motion.img
                                layoutId="crane-image-zoom"
                                src={equipment.imageUrl}
                                alt={equipment.name}
                                className="aspect-video w-full rounded-lg object-cover"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                loading="lazy"
                            />
                        </div>

                        <Card className="border-border/60 bg-card/40 shadow-md backdrop-blur-sm">
                            <CardHeader className="border-b border-border/40 pb-4">
                                <CardTitle className="font-display text-lg font-bold tracking-tight text-foreground uppercase">
                                    Technical Specs
                                </CardTitle>
                                <CardDescription className="text-xs text-muted-foreground">
                                    Manufacturer and mechanical specifications
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-border/40">
                                    <div className="flex justify-between p-4 text-sm">
                                        <span className="font-medium text-muted-foreground">
                                            Max Boom Length
                                        </span>
                                        <span className="font-semibold text-foreground">
                                            {equipment.maxBoomLength}
                                        </span>
                                    </div>
                                    <div className="flex justify-between p-4 text-sm">
                                        <span className="font-medium text-muted-foreground">
                                            Max Hook Height
                                        </span>
                                        <span className="font-semibold text-foreground">
                                            {equipment.maxHookHeight}
                                        </span>
                                    </div>
                                    {Object.entries(equipment.specs || {}).map(
                                        ([key, value]) => (
                                            <div
                                                key={key}
                                                className="flex justify-between gap-4 p-4 text-sm"
                                            >
                                                <span className="text-left font-medium text-muted-foreground">
                                                    {key}
                                                </span>
                                                <span className="text-right font-semibold text-foreground">
                                                    {value}
                                                </span>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Wrapper>

            <AnimatePresence>
                {isZoomed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsZoomed(false)}
                        className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-md"
                    >
                        <div className="relative flex w-full max-w-5xl items-center justify-center">
                            <motion.img
                                layoutId="crane-image-zoom"
                                src={equipment.imageUrl}
                                alt={equipment.name}
                                className="aspect-video w-full rounded-2xl border border-white/10 object-cover shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            />

                            {/* Close Button */}
                            <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ delay: 0.1 }}
                                onClick={() => setIsZoomed(false)}
                                className="absolute top-4 right-4 cursor-pointer rounded-full border border-white/10 bg-black/60 p-2 text-white/80 transition-colors hover:bg-black/80 hover:text-white"
                                aria-label="Close image zoom"
                            >
                                <X className="size-5" />
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

EquipmentShow.displayName = 'EquipmentShow';

EquipmentShow.layout = MainLayout;
