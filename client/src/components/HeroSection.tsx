import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/AI_dashboard_hero_background_e65ba149.png";

interface HeroSectionProps {
  onStartTrial: () => void;
}

export default function HeroSection({ onStartTrial }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#667EEA]/90 via-[#764BA2]/85 to-[#667EEA]/90" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        <h1
          className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight"
          data-testid="text-hero-headline"
        >
          Your AI-Powered
          <br />
          Productivity Partner
        </h1>

        <p
          className="text-lg md:text-xl text-white/95 mb-8 max-w-2xl mx-auto leading-relaxed"
          data-testid="text-hero-subheadline"
        >
          Transform how you work with intelligent task management. Let AI handle
          scheduling, prioritization, and reminders while you focus on what matters.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            className="bg-white/95 hover:bg-white text-[#667EEA] backdrop-blur-md border border-white/20 min-w-[200px]"
            onClick={onStartTrial}
            data-testid="button-start-trial"
          >
            Start Free Trial
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md min-w-[200px]"
            data-testid="button-watch-demo"
          >
            <Play className="mr-2 w-4 h-4" />
            Watch Demo
          </Button>
        </div>

        <p
          className="text-white/90 text-sm font-medium"
          data-testid="text-trust-indicator"
        >
          Trusted by 10,000+ teams worldwide
        </p>
      </div>
    </section>
  );
}
