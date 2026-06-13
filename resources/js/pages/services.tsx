import { Link } from '@inertiajs/react';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import React from 'react';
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

interface ServiceItem {
    id: string;
    title: string;
    iconName: string;
    description: string;
    details: string[];
    imageUrl: string;
}

export const SERVICES_LIST: ServiceItem[] = [
    {
        id: 'crane-hire',
        title: 'Mobile Crane Hire',
        iconName: 'Crane',
        description:
            'Flexible and fully certified crane rental packages, including highly trained operators, rigging support, and comprehensive on-site lifting safety insurance.',
        details: [
            '20-Ton to 220-Ton capacity fleet',
            'All-Terrain, Rough-Terrain, & Truck Mounted cranes available',
            'Certified, background-tested, and experienced crane operators',
            'Comprehensive on-site fuel, rigging, and transport coordination',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 'rigging',
        title: 'Precision Rigging & Machine Moving',
        iconName: 'ShieldAlert',
        description:
            'End-to-end relocation of heavy industrial plant machinery, factories, transformers, and valuable medical components using custom jacks, skates, and lifting frames.',
        details: [
            'Industrial generator and transformer placement',
            'Factory assembly-line dismantling and re-installation',
            'Complex tandem crane lift coordinators',
            'Certified tackle, slings, spreader beams, and shackles',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 'trucking',
        title: 'Heavy Haulage & Direct Transport',
        iconName: 'Truck',
        description:
            'Oversized load transport and heavy logistics. We secure abnormal load permits, police escorts, and route surveys to ensure reliable transport throughout South Africa.',
        details: [
            'Lowbed, multi-axle, and step-deck heavy trailer fleet',
            'Abnormal load permit registration with government authorities',
            'Professional route clearance surveys and clearance diagnostics',
            'Cross-provincial heavy logistics across SA hubs',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 'consulting',
        title: 'CAD Lift Planning & Consulting',
        iconName: 'FileText',
        description:
            'Advanced lift engineers design detailed CAD drawings and 3D mockups. Ensuring lift angles, safety clearances, and ground pressure loadings are calculated before the hook arrives.',
        details: [
            'Detailed AutoCAD crane placement layout specs',
            'Ground bearing pressure analysis and outrigger padding design',
            'SANS compliant regulatory Method Statements & Lift Studies',
            'Risk assessment auditing and on-site expert lift supervisors',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 'repairs',
        title: 'Repairs, Load Testing & Maintenance',
        iconName: 'Settings',
        description:
            'Full workshop mechanics and mobile service teams. We keep crane machinery operating safely and carry out structural weld testing, hydraulic repairs, and annual load testing certs.',
        details: [
            'Annual regulatory crane load testing and certification (LTI/LME)',
            'On-site field service response units 24/7',
            'Hydraulic ram seals, engine rebuilds, system calibration',
            'Non-destructive testing (NDT) on booms and outriggers',
        ],
        imageUrl:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    },
];

const getServiceIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];

    if (IconComponent) {
        return <IconComponent className="size-6 text-primary" />;
    }

    // Fallbacks if some icons are not exported directly under the names
    if (iconName === 'Crane') {
        // Fallback to Wrench or Shield if Crane icon is not found in local lucide-react
        const WrenchIcon = LucideIcons.Wrench;

        return <WrenchIcon className="size-6 text-primary" />;
    }

    const InfoIcon = LucideIcons.Info;

    return <InfoIcon className="size-6 text-primary" />;
};

export default function Services() {
    return (
        <div className="bg-gradient-to-b from-background via-background/95 to-secondary/20 py-24">
            <Wrapper>
                {/* Header Section */}
                <div className="mb-16 max-w-3xl space-y-6 text-left">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold tracking-widest text-primary uppercase">
                        OUR OFFERINGS
                    </span>
                    <h1 className="font-display text-4xl font-black tracking-tight text-foreground uppercase sm:text-6xl">
                        Technical Lifting Services
                    </h1>
                    <p className="font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Providing comprehensive mobile and tower crane rentals,
                        abnormal heavy load haulage, and technical rigging
                        engineering built on absolute safety.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {SERVICES_LIST.map((service) => (
                        <Card
                            key={service.id}
                            className="group flex flex-col overflow-hidden border-border/60 bg-card/50 backdrop-blur-xs transition-all duration-300 hover:border-primary/40 hover:shadow-lg"
                        >
                            {/* Card Image */}
                            <div className="relative aspect-video overflow-hidden border-b border-border/40">
                                <img
                                    src={service.imageUrl}
                                    alt={service.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 rounded-lg border border-border/40 bg-background/90 p-2.5 shadow-sm backdrop-blur-xs">
                                    {getServiceIcon(service.iconName)}
                                </div>
                            </div>

                            {/* Card Header & Content */}
                            <CardHeader className="flex-none space-y-2">
                                <CardTitle className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                                    {service.title}
                                </CardTitle>
                                <CardDescription className="min-h-[72px] text-sm leading-relaxed text-muted-foreground">
                                    {service.description}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="flex flex-1 flex-col justify-between space-y-4 pt-0">
                                {/* Details List */}
                                <div className="space-y-2.5">
                                    {service.details.map((detail, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-start gap-2.5 text-xs leading-normal text-muted-foreground"
                                        >
                                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                                            <span>{detail}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Call to Action Section */}
                <div className="mx-auto mt-20 max-w-4xl space-y-6 rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center sm:p-12">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Need a custom lifting plan or site survey?
                    </h2>
                    <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base">
                        Get in touch with our certified engineers today to map
                        out lift angles, safety clearances, and calculate ground
                        pressure loadings.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-2">
                        <Button size="lg" asChild className="shadow-md">
                            <Link prefetch={true} href={contactUs.url()}>
                                <span>Request a Lift Study</span>
                                <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link prefetch={true} href={equipmentIndex.url()}>
                                View Crane Fleet
                            </Link>
                        </Button>
                    </div>
                </div>
            </Wrapper>
        </div>
    );
}

Services.displayName = 'Services';
Services.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;
