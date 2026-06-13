import { Link } from '@inertiajs/react';
import { ArrowRight, Compass, Shield, Truck, Wrench } from 'lucide-react';
import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import Wrapper from '@/components/ui/wrapper';
import MainLayout from '@/layouts/main-layout';
import { show } from '@/routes/equipment';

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

interface EquipmentIndexProps {
    equipment: EquipmentItem[];
}

const getCraneIcon = (type: string) => {
    switch (type) {
        case 'truck-crane':
            return <Truck className="size-5 text-primary" />;
        case 'rough-terrain':
            return <Compass className="size-5 text-primary" />;
        case 'all-terrain':
            return <Shield className="size-5 text-primary" />;
        case 'heavy-lift':
            return <Wrench className="size-5 text-primary" />;
        default:
            return <Wrench className="size-5 text-primary" />;
    }
};

export default function EquipmentIndex({
    equipment = [],
}: EquipmentIndexProps) {
    return (
        <div className="bg-gradient-to-b from-background via-background/95 to-secondary/20 py-24">
            <Wrapper>
                <div className="mb-16 space-y-6 text-left">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold tracking-widest text-primary uppercase">
                        Tooling & Fleet
                    </span>
                    <h1 className="font-display text-4xl font-black tracking-tight text-foreground uppercase sm:text-6xl">
                        Equipment Lineup
                    </h1>
                    <p className="max-w-2xl font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Get instant lifting estimators, rates, and technical
                        rigging consultation. Available 24/7 for emergency field
                        support.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {equipment.map((crane) => (
                        <Link
                            key={crane.id}
                            href={show.url(crane.slug)}
                            className="block group"
                        >
                            <Card className="h-full flex flex-col justify-between overflow-hidden border-border/60 bg-card/50 pt-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg">
                                {/* Accent line on hover */}
                                <div className="absolute top-0 right-0 left-0 z-10 h-1 origin-left scale-x-0 transform bg-primary transition-transform duration-300 group-hover:scale-x-100" />

                                {/* Card Image */}
                                <div className="relative aspect-video w-full overflow-hidden border-b border-border/40 bg-muted">
                                    <img
                                        src={crane.imageUrl}
                                        alt={crane.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent" />
                                </div>

                                <div>
                                    <CardHeader className="flex flex-row items-start justify-between gap-4 pb-4">
                                        <div className="flex items-start gap-3">

                                            <div>
                                                <CardTitle className="text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                                                    {crane.name}
                                                </CardTitle>
                                                <CardDescription className="mt-0.5 text-xs font-medium text-muted-foreground">
                                                    {crane.typeName}
                                                </CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-6 pt-2">
                                        {/* Badges */}
                                        <div className="flex flex-wrap gap-2">
                                            <Badge
                                                variant="secondary"
                                                className="font-semibold"
                                            >
                                                {crane.capacity}
                                            </Badge>
                                            <Badge
                                                variant="outline"
                                                className="border-primary/20 text-primary"
                                            >
                                                {crane.capacityNum}t Class
                                            </Badge>
                                        </div>

                                        {/* Description */}
                                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                            {crane.description}
                                        </p>

                                        {/* Key Specs */}
                                        <div className="grid grid-cols-2 gap-4 rounded-lg border border-border/40 bg-secondary/50 px-4 py-3 text-xs">
                                            <div>
                                                <span className="mb-1 block font-medium text-muted-foreground">
                                                    Max Boom
                                                </span>
                                                <span className="font-semibold text-foreground">
                                                    {crane.maxBoomLength}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="mb-1 block font-medium text-muted-foreground">
                                                    Max Hook Height
                                                </span>
                                                <span className="font-semibold text-foreground">
                                                    {crane.maxHookHeight}
                                                </span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </div>

                                <CardFooter className="mt-auto border-t border-border/40 pt-6">
                                    <div className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                                        <span>Technical Specs</span>
                                        <ArrowRight className="size-4 transform transition-transform duration-200 group-hover/btn:translate-x-1" />
                                    </div>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Wrapper>
        </div>
    );
}

EquipmentIndex.displayName = 'EquipmentIndex';

EquipmentIndex.layout = MainLayout;
