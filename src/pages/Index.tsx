import HeroSection from "@/components/restaurant/HeroSection";
import AboutSection from "@/components/restaurant/AboutSection";
import CuisineSection from "@/components/restaurant/CuisineSection";
import GallerySection from "@/components/restaurant/GallerySection";
import ReviewsSection from "@/components/restaurant/ReviewsSection";
import LocationSection from "@/components/restaurant/LocationSection";
import ReservationSection from "@/components/restaurant/ReservationSection";
import CTASection from "@/components/restaurant/CTASection";
import Footer from "@/components/restaurant/Footer";
import Header from "@/components/restaurant/Header";
import WhatsAppButton from "@/components/restaurant/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <CuisineSection />
      <GallerySection />
      <ReviewsSection />
      <LocationSection />
      <ReservationSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
