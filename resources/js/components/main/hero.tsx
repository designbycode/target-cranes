import { ArrowRight, ShieldCheck } from 'lucide-react';
import React from 'react';
import HeroImage from '@/../images/hdr.jpeg';
import { Button } from '@/components/ui/button';

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 sm:px-6 lg:px-8"
            aria-labelledby="hero-title"
        >
            {/* Cinematic Full-screen Background Image & Premium Dual Gradients */}
            <div className="absolute inset-0 bg-background">
                <img
                    src={HeroImage}
                    alt="Target Cranes South Africa heavy rigging mobile tower crane"
                    className="h-full w-full object-cover opacity-20 filter"
                    referrerPolicy="no-referrer"
                />
                {/* Subtle radial light core to emphasize text depth */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,var(--background)_90%)]" />
                {/* Deep architectural linear overlays */}
                <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background/50 to-transparent" />
                {/* Technical drafting grid overlay */}
                {/*<div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />*/}
            </div>

            {/* Centered Premium Typography Deck */}
            <div className="relative z-10 mx-auto max-w-5xl space-y-8 pt-20 text-center">
                {/* Premium Tiny Pinned Badge */}
                <div className="inline-flex items-center space-x-2.5 rounded-full border border-border bg-muted/80 px-4 py-2 font-mono text-xs font-bold tracking-widest text-destructive uppercase backdrop-blur-md">
                    <span className="flex h-2 w-2">
                        <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive"></span>
                    </span>
                    <span className="text-muted-foreground">
                        SANS 10124 APPROVED DISPATCH
                    </span>
                </div>

                {/* Cinematic Main Title */}
                <div className="space-y-4">
                    <h1
                        id="hero-title"
                        className="font-display text-4xl leading-[0.9] font-black tracking-tight text-foreground uppercase drop-shadow-md drop-shadow-black/30 select-none sm:text-6xl lg:text-8xl dark:drop-shadow-black"
                    >
                        PRECISION HEAVY <br />
                        <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                            LIFTING
                        </span>{' '}
                        SOLUTIONS
                    </h1>
                    <p className="my-4 block font-mono text-sm tracking-widest text-foreground uppercase sm:text-lg">
                        CAPE TOWN • JOHANNESBURG • Gqeberha • DURBAN
                    </p>
                </div>

                {/* Description Narrative */}
                <p className="mx-auto max-w-3xl font-sans text-base leading-relaxed font-medium text-foreground drop-shadow-xs drop-shadow-black/30 sm:text-xl dark:drop-shadow-black">
                    Providing world-class crane hire, abnormal heavy load
                    haulage, and specialized technical rigging solutions across
                    South Africa. Engineered to zero-harm standards built on
                    transparent, contract-backed safety plans.
                </p>

                {/* Quick Stats Grid with architectural thin design borders */}
                <div className="mx-auto my-8 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/90 bg-border/55 lg:grid-cols-4">
                    <div className="bg-card/80 p-6 text-center backdrop-blur-md">
                        <span className="font-display block text-3xl font-black text-foreground sm:text-4xl">
                            500T
                        </span>
                        <span className="mt-1 block font-sans text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                            MAX CAPACITY
                        </span>
                    </div>
                    <div className="bg-card/80 p-6 text-center backdrop-blur-md">
                        <span className="font-display block text-3xl font-black text-foreground sm:text-4xl">
                            ZERO
                        </span>
                        <span className="mt-1 block font-sans text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                            SAFETY LIABILITIES
                        </span>
                    </div>
                    <div className="bg-card/80 p-6 text-center backdrop-blur-md">
                        <span className="font-display block text-3xl font-black text-foreground sm:text-4xl">
                            25+ YRS
                        </span>
                        <span className="mt-1 block font-sans text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                            INDUSTRY RECORD
                        </span>
                    </div>
                    <div className="bg-card/80 p-6 text-center backdrop-blur-md">
                        <span className="font-display block text-3xl font-black text-destructive sm:text-4xl">
                            24/7
                        </span>
                        <span className="mt-1 block font-sans text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                            FAST FIELD DISPATCH
                        </span>
                    </div>
                </div>

                {/* Action Button Set */}
                <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
                    <Button
                        size="xl"
                        className="font-display w-full cursor-pointer shadow-lg transition-all duration-200 active:scale-95 sm:w-auto"
                        aria-label="Calculate customized lift plans"
                    >
                        <span>Instant Lifting Estimator</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>

                    <Button
                        variant="secondary"
                        size="xl"
                        className="font-display w-full cursor-pointer border border-border bg-secondary/90 transition-all duration-200 hover:bg-secondary active:scale-95 sm:w-auto"
                        aria-label="View rental catalogue"
                    >
                        <span>View Active Fleet</span>
                    </Button>
                </div>

                {/* Minimal Dispatch Footer Banner */}
                <div className="flex items-center justify-center space-x-6 pt-4 font-mono text-[11px] text-muted-foreground">
                    <div className="flex items-center space-x-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span>SABS & SANS 10124 FULL CERTIFIED</span>
                    </div>
                    <span className="text-muted-foreground/50">•</span>
                    <div className="flex items-center space-x-1.5">
                        <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                        <span className="transition-colors hover:text-foreground">
                            EMERGENCY RIGGING: 063 673 7500
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

Hero.displayName = 'Hero';
