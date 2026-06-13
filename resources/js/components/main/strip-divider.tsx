import { cn } from '@/lib/utils';

export default function StripDivider({ className }: { className?: string }) {
    return (
        <div
            aria-hidden={true}
            className={cn('border-y-3 border-primary', className)}
        >
            <div
                className={`h-6 bg-[repeating-linear-gradient(45deg,var(--primary),var(--primary)_40px,var(--background)_10px,var(--background)_80px)] bg-left`}
            ></div>
        </div>
    );
}
