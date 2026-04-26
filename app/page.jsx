import BlogSection from "@/components/BlogSection";
import BottomCtaSection from "@/components/BottomCtaSection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import LogoStrip from "@/components/LogoStrip";
import PowerSection from "@/components/PowerSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyUsSection from "@/components/WhyUsSection";

export default function Page() {
  return (
    <>
      <main className="bg-solar-page">
        <HeroSection />
        <LogoStrip />
        <IntroSection />
        <PowerSection />
        <ServicesSection />
        <WhyUsSection />
        <ProjectsSection />
        <BlogSection />
        <TestimonialsSection />
        <FAQSection />
        <BottomCtaSection />
      </main>
      <FooterSection />
    </>
  );
}
