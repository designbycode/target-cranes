import MainNavigation from '@/layouts/main/main-navigation';
import MainFooter from '@/layouts/main/main-footer';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative flex min-h-screen flex-col bg-background text-foreground">
            <MainNavigation />
            <main className="flex-1">{children}</main>
            <MainFooter />
        </div>
    );
}
