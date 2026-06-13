import { Link, usePage } from '@inertiajs/react';
import { Menu, Phone } from 'lucide-react';
import MainLogo from '@/components/main/main-logo';
import ThemeToggle from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import Wrapper from '@/components/ui/wrapper';
import { cn } from '@/lib/utils';
import { contactUs, home, liftingCalculator, services } from '@/routes';
import { index as equipmentIndex } from '@/routes/equipment';
import { index as projectIndex } from '@/routes/projects';

export default function MainNavigation() {
    const { url } = usePage();

    const navLinks = [
        { label: 'Home', href: home.url() },
        { label: 'Services', href: services.url() },
        { label: 'Equipment Lineup', href: equipmentIndex.url() },
        { label: 'Project Showcase', href: projectIndex.url() },
        { label: 'Lifting Calculator', href: liftingCalculator.url() },
        { label: 'Enquiry Hub', href: contactUs.url() },
    ];

    const isLinkActive = (href: string) => {
        if (href === '/') {
            return url === '/';
        }

        return url.startsWith(href);
    };

    return (
        <>
            <div className="fixed inset-x-0 top-0 z-50 h-16 border-b border-border bg-background/80 text-foreground backdrop-blur-md">
                <Wrapper className="flex h-full items-center justify-between">
                    {/* Left side: Brand Logo */}
                    <div className="flex items-center">
                        <Link
                            href={home.url()}
                            className="text-lg font-bold tracking-tight"
                        >
                            <MainLogo className={`h-10`} />
                        </Link>
                    </div>

                    {/* Center: Navigation Links */}
                    <nav className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'text-sm font-medium transition-colors hover:text-primary',
                                    isLinkActive(link.href)
                                        ? 'text-primary'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right side: Utilities */}
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Button asChild className="hidden sm:inline-flex">
                            <a href="tel:0636737500">
                                <Phone className="size-4" />
                                <span>063 673 7500</span>
                            </a>
                        </Button>
                        <Button asChild size="icon" className="sm:hidden">
                            <a
                                href="tel:0636737500"
                                aria-label="Call 063 673 7500"
                            >
                                <Phone className="size-4" />
                            </a>
                        </Button>

                        {/* Mobile Navigation Menu */}
                        <div className="md:hidden">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-9 w-9 rounded-md"
                                    >
                                        <Menu className="h-5 w-5" />
                                        <span className="sr-only">
                                            Toggle menu
                                        </span>
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right" className="p-6">
                                    <SheetHeader className="mb-6 p-0">
                                        <SheetTitle className="text-left text-lg font-bold tracking-tight">
                                            Target Cranes
                                        </SheetTitle>
                                    </SheetHeader>
                                    <nav className="flex flex-col gap-4">
                                        {navLinks.map((link) => (
                                            <SheetClose asChild key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    className={cn(
                                                        'border-b border-border/40 py-2 text-base font-medium transition-colors hover:text-primary',
                                                        isLinkActive(link.href)
                                                            ? 'text-primary'
                                                            : 'text-muted-foreground',
                                                    )}
                                                >
                                                    {link.label}
                                                </Link>
                                            </SheetClose>
                                        ))}
                                    </nav>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </Wrapper>
            </div>
        </>
    );
}

MainNavigation.displayName = 'MainNavigation';
