import React from 'react';
import { cn } from '@/lib/utils';

type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
    badge?: string;
    heading: string;
    subHeading?: string;
    as?: HeadingElement;
    size?: 'default' | 'sm';
    children?: React.ReactNode;
}

const headingSizes = {
    default: 'text-4xl sm:text-6xl',
    sm: 'text-2xl sm:text-4xl',
};

export default function PageHeading({
    badge,
    heading,
    subHeading,
    className,
    children,
    as: Component = 'h1',
    size = 'default',
    ...props
}: Props) {
    return (
        <div className={cn('space-y-6 text-left', className)} {...props}>
            {badge && (
                <span className="font-mono text-xs font-bold tracking-widest text-primary uppercase">
                    {badge}
                </span>
            )}
            <Component
                className={cn(
                    'font-display font-black tracking-tight text-foreground uppercase',
                    headingSizes[size],
                )}
            >
                {heading}
            </Component>
            {subHeading && (
                <p className="max-w-2xl font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {subHeading}
                </p>
            )}
            {children}
        </div>
    );
}
