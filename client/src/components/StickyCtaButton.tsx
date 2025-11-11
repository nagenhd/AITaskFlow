import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

interface StickyCtaButtonProps {
  onClick: () => void;
}

export default function StickyCtaButton({ onClick }: StickyCtaButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8;
      setVisible(window.scrollY > heroHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <Button
        size="lg"
        onClick={onClick}
        className="shadow-lg"
        data-testid="button-sticky-cta"
      >
        Start Free Trial
        <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
  );
}
