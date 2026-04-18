import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import RoofingTypesSection from "@/components/RoofingTypesSection";
import OurWorksSection from "@/components/OurWorksSection";
import EmergencySection from "@/components/EmergencySection";
import InsuranceSection from "@/components/InsuranceSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import FreeEstimateSection from "@/components/FreeEstimateSection";
import ReferralSection from "@/components/ReferralSection";
import ReferralDrawer from "@/components/ReferralDrawer";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import FAQSection from "@/components/FAQSection";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <ReferralDrawer />
      <HeroSection />
      <ServicesSection />
      <RoofingTypesSection />
      <OurWorksSection />
      <EmergencySection />
      <InsuranceSection />
      <WhyChooseUsSection />
      <FreeEstimateSection />
      <ReferralSection />
      <ServiceAreaSection />
      <FAQSection />
      <ContactFormSection />
      <Footer />
    </main>
  );
}
