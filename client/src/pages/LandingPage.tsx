import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import SignupModal from "@/components/SignupModal";
import StickyCtaButton from "@/components/StickyCtaButton";
import { useState } from "react";

export default function LandingPage() {
  const [signupModalOpen, setSignupModalOpen] = useState(false);

  const handleStartTrial = () => {
    setSignupModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection onStartTrial={handleStartTrial} />
      <FeaturesSection />
      <TestimonialsSection />
      <Footer />
      <StickyCtaButton onClick={handleStartTrial} />
      <SignupModal open={signupModalOpen} onOpenChange={setSignupModalOpen} />
    </div>
  );
}
