import React from 'react';
import Wrapper from '@/components/ui/wrapper';
import { Link } from '@inertiajs/react';
import { home, services, liftingCalculator, contactUs } from '@/routes';

export default function MainFooter() {
    return (
        <Wrapper
            as="footer"
            className="mt-auto border-t border-border pt-12 pb-8 text-muted-foreground"
        >
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex items-center space-x-2">
                    <span className="font-display text-sm font-bold tracking-tight text-foreground uppercase">
                        Target Cranes
                    </span>
                    <span className="text-muted-foreground/50">•</span>
                    <span className="text-xs">
                        &copy; {new Date().getFullYear()} Target Cranes. All
                        rights reserved.
                    </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
                    <Link
                        href={home.url()}
                        prefetch={true}
                        className="transition-colors hover:text-primary"
                    >
                        Home
                    </Link>
                    <Link
                        prefetch={true}
                        href={services.url()}
                        className="transition-colors hover:text-primary"
                    >
                        Services
                    </Link>
                    <Link
                        prefetch={true}
                        href={liftingCalculator.url()}
                        className="transition-colors hover:text-primary"
                    >
                        Lifting Calculator
                    </Link>
                    <Link
                        prefetch={true}
                        href={contactUs.url()}
                        className="transition-colors hover:text-primary"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
            {/* Sub-footer attribution */}
            <div className="mt-8 border-t border-border/40 pt-6 text-center font-mono text-[10px] text-muted-foreground/60">
                Design and Developed by{' '}
                <a
                    href="https://designbycode.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline transition-colors hover:text-primary"
                >
                    designbycode
                </a>
            </div>
        </Wrapper>
    );
}

MainFooter.displayName = 'MainFooter';
