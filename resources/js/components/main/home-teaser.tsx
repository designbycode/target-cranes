import {
    BarChart2,
    Briefcase,
    ChevronRight,
    ShieldCheck,
    Truck,
} from 'lucide-react';
import React from 'react';
import Wrapper from '@/components/ui/wrapper';
import { cn } from '@/lib/utils';
import HeroImage from '@/../images/hdr.jpeg';
import PageHeading from '@/components/main/page-heading';

interface HomeTeaserProps {
    className?: string;
    onNavClick?: (target: string) => void;
}

export default function HomeTeaser({
    className,
    onNavClick = () => {},
}: HomeTeaserProps) {
    const highlights = [
        {
            num: '01',
            title: 'Heavy Rigging Fleet',
            description:
                'Explore our multi-ton certified mobile telescopic crane fleet, rough terrain rigs, and mechanical hook tackle blocks.',
            icon: Truck,
            target: 'fleet',
            cta: 'View Crane Fleet',
        },
        {
            num: '02',
            title: 'Lifting Safety Estimator',
            description:
                'Run instantaneous safety margin audits against certified structural load coefficients under official SANS standards.',
            icon: BarChart2,
            target: 'calculator',
            cta: 'Open Lifts Calculator',
        },
        {
            num: '03',
            title: 'Certified Rigging Services',
            description:
                'We handle abnormal logistics cargo haulage, dual twin tandem lift setups, and comprehensive insurance engineering.',
            icon: Briefcase,
            target: 'services',
            cta: 'Explore Services',
        },
    ];

    const stats = [
        { label: 'SANS 10124 (SABS) Compliant Lifts', value: '100%' },
        { label: 'Available Heavy Rigs', value: '45+' },
        { label: 'Average Dispatch Quote Response Time', value: '< 1Hr' },
        { label: 'South Africa Projects Handled', value: '850+' },
    ];

    return (
        <section
            className={cn(
                'border-t border-border/60 bg-background py-24 text-foreground',
                className,
            )}
            aria-labelledby="home-teaser-heading"
        >
            <Wrapper>
                {/* Core Corporate Bio with Swiss Offset Grid */}
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                    <div className="space-y-8 text-left lg:col-span-6">
                        <PageHeading
                            badge="CORES OF SAFETY & PRECISION"
                            heading={`SOUTH AFRICA'S HEAVY CRANE HIRING STANDARD`}
                            subHeading={`Target Cranes delivers premium mobile vehicle and
                            structural tower cranes along with seasoned
                            certified rigging services. Operated strictly under
                            local legislative guidelines, our machinery
                            undergoes stringent periodic stress tests to
                            guarantee zero load compromise.`}
                        >
                            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                                <button
                                    onClick={() => onNavClick('contact')}
                                    className="font-display cursor-pointer rounded-lg bg-primary px-8 py-4 text-center text-xs font-bold tracking-widest text-primary-foreground uppercase shadow-lg transition-all hover:bg-primary/90"
                                >
                                    Request Dispatch Rates
                                </button>
                                <button
                                    onClick={() => onNavClick('showcase')}
                                    className="font-display cursor-pointer rounded-lg border border-border bg-transparent px-8 py-4 text-center text-xs font-bold tracking-widest text-foreground uppercase transition-all hover:bg-accent hover:text-accent-foreground"
                                >
                                    Read Site Case Studies
                                </button>
                            </div>
                        </PageHeading>
                    </div>

                    {/* Visual Accents representing the Silver-metallic mechanics & Safety guidelines */}
                    <div className="space-y-8 lg:col-span-6">
                        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-background">
                            <img
                                src={HeroImage}
                                alt="Target Cranes certified mobile rigging and load lifting crew on site"
                                className="h-full w-full object-cover"
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-4 left-4 flex items-center space-x-1.5 rounded-md border border-primary bg-primary px-3 py-1.5 font-mono text-[9px] font-bold tracking-widest text-primary-foreground uppercase shadow-md">
                                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
                                <span>ACTIVE FIELD DISPATCH TEAM</span>
                            </div>
                        </div>

                        <div className="relative space-y-6 overflow-hidden rounded-lg border border-border bg-card p-8 text-left shadow-sm">
                            <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-primary/5 blur-2xl"></div>

                            <div className="flex items-center space-x-3 text-primary">
                                <ShieldCheck className="h-5 w-5 shrink-0" />
                                <span className="font-mono text-xs font-bold tracking-widest uppercase">
                                    SANS 10124 (SABS) CERTIFICATION CODE
                                </span>
                            </div>

                            <h3 className="font-display text-xl leading-snug font-black tracking-tight text-foreground uppercase lg:text-2xl">
                                WE ASSUME FULL CONTRACTUAL RIGGING COMPLIANCE
                            </h3>

                            <p className="font-sans text-xs leading-relaxed text-muted-foreground">
                                Every hire contract automatically secures our
                                legal lifting plan, full liability insurance
                                verification, qualified crane operators, and
                                modern silver-grade support gear.
                            </p>

                            <ul className="space-y-2.5 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                                <li className="flex items-center space-x-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                    <span>
                                        Fully qualified SANS certified
                                        technicians & signalers
                                    </span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                    <span>
                                        Active 24/7 technical logistics hotline
                                        support
                                    </span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                    <span>
                                        Rigid load monitoring indicator
                                        calibration
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Highlight Blueprint Grid leading to individual pages */}
                <div className="space-y-8 pt-8">
                    <div className="space-y-2 text-left">
                        <span className="font-mono text-xs font-bold tracking-widest text-primary uppercase">
                            DEEP LINK PORTALS
                        </span>
                        <h3 className="font-display text-2xl font-black tracking-tight text-foreground uppercase sm:text-4xl">
                            PROVEN ENGINEERING DEPLOYED SYSTEMS
                        </h3>
                    </div>

                    {/* Clean Thin Swiss grid layout */}
                    <div className="grid animate-[fadeIn_0.5s_ease-out] grid-cols-1 gap-y-8 divide-border border-t border-b border-border py-4 md:grid-cols-3 md:gap-y-0 md:divide-x">
                        {highlights.map((item, index) => {
                            return (
                                <div
                                    key={index}
                                    className="group relative flex flex-col justify-between p-6 text-left transition-all duration-300 hover:bg-muted/50 sm:p-8"
                                >
                                    <div className="space-y-6">
                                        <span className="block font-mono text-6xl leading-none font-bold text-primary/60">
                                            {item.num}
                                        </span>
                                        <h4 className="font-display text-lg font-bold tracking-tight text-foreground uppercase lg:text-xl">
                                            {item.title}
                                        </h4>
                                        <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => onNavClick(item.target)}
                                        className="mt-8 flex w-full cursor-pointer items-center justify-between text-left font-mono text-xs font-bold tracking-wider text-primary uppercase transition-colors duration-300 outline-none group-hover:text-foreground"
                                    >
                                        <span>{item.cta}</span>
                                        <ChevronRight className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1.5" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Sophisticated Architectural Statistics Panel */}
                <div className="pt-4 text-left">
                    <div className="grid grid-cols-2 gap-8 border-t border-border pt-12 lg:grid-cols-4">
                        {stats.map((stat, idx) => (
                            <div
                                key={idx}
                                className="space-y-2 border-l-2 border-primary pl-4"
                            >
                                <span className="font-display block text-3xl leading-none font-black text-foreground sm:text-4xl">
                                    {stat.value}
                                </span>
                                <span className="block font-sans text-[10px] leading-relaxed font-bold tracking-wider text-muted-foreground uppercase">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </Wrapper>
        </section>
    );
}

HomeTeaser.displayName = 'HomeTeaser';
