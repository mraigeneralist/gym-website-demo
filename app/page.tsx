import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import Programs from "@/components/Programs";
import Trainers from "@/components/Trainers";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="noise-overlay">
      <Navbar />
      <Hero />
      <StatsStrip />
      <Programs />
      <Trainers />
      <Pricing />
      <Testimonials />
      <Gallery />
      <CTABanner />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
