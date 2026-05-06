import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ConsoleSection from "@/components/ConsoleSection";
import MapSection from "@/components/MapSection";
import ForWhoSection from "@/components/ForWhoSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AnimationProvider from "@/components/AnimationProvider";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
    <AnimationProvider />
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <ConsoleSection />
    <MapSection />
    <ForWhoSection />
    <AnalyticsSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
