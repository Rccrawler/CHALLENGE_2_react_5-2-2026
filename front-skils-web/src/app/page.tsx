import CameraScroll from '@/components/CameraScroll';
import Navbar from '@/components/Navbar';
import MenuSection from '@/components/sections/MenuSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import GallerySection from '@/components/sections/GallerySection';
import ReservationSection from '@/components/sections/ReservationSection';
import LocationSection from '@/components/sections/LocationSection';
import FAQSection from '@/components/sections/FAQSection';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="relative">
      {/* Navigation */}
      <Navbar />

      {/* Hero - Scrollytelling */}
      <CameraScroll />

      {/* Menu Section */}
      <MenuSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Reservation Section */}
      <ReservationSection />

      {/* Location Section */}
      <LocationSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
