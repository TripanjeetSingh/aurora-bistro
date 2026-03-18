import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import MenuSection from "../components/MenuSection";
import GallerySection from "../components/GallerySection";
import AboutSection from "../components/AboutSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <main>
      {/* Edge glows — viewport-side ambient light */}
      <div className="edge-glow-l" />
      <div className="edge-glow-r" />

      <Navbar />
      <HeroSection />
      <MenuSection />
      <GallerySection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}