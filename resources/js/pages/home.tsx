import Hero from '@/components/main/hero';
import HomeTeaser from '@/components/main/home-teaser';
import StripDivider from '@/components/main/strip-divider';
import MainLayout from '@/layouts/main-layout';

export default function Home() {
    return (
        <div>
            <Hero />
            <StripDivider />
            <HomeTeaser />
        </div>
    );
}

Home.displayName = 'Home';

Home.layout = MainLayout;
