import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { DestinationSection } from './components/DestinationSection';
import { CreativeEconomySection } from './components/CreativeEconomySection';
import { CultureEventSection } from './components/CultureEventSection';
import { GallerySection } from './components/GallerySection';
import { TourPackagesSection } from './components/TourPackagesSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ProfileSection />
      <DestinationSection />
      <CreativeEconomySection />
      <CultureEventSection />
      <GallerySection />
      <TourPackagesSection />
      <Footer />
    </div>
  );
}