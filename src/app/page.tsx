import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import RoofingTypesSection from "@/components/RoofingTypesSection";
import EmergencySection from "@/components/EmergencySection";
import InsuranceSection from "@/components/InsuranceSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FreeEstimateSection from "@/components/FreeEstimateSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <RoofingTypesSection />
      <EmergencySection />
      <InsuranceSection />
      <WhyChooseUsSection />
      <FreeEstimateSection />
      <ServiceAreaSection />
      <ContactFormSection />
      <Footer />
    </main>
  );
}
