import { Card } from "@/components/ui/card";
import { Clock, Sparkles, Bell } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Smart Scheduling",
    description:
      "AI analyzes your work patterns and automatically schedules tasks at optimal times, ensuring maximum productivity throughout your day.",
  },
  {
    icon: Sparkles,
    title: "Intelligent Prioritization",
    description:
      "Machine learning algorithms evaluate task urgency, dependencies, and deadlines to prioritize what truly matters most.",
  },
  {
    icon: Bell,
    title: "Automated Reminders",
    description:
      "Never miss a deadline again. Smart notifications adapt to your preferences and send timely reminders when you need them.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-display font-bold text-4xl md:text-5xl mb-4"
            data-testid="text-features-headline"
          >
            AI-Powered Features
          </h2>
          <p
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            data-testid="text-features-description"
          >
            Harness the power of artificial intelligence to streamline your workflow
            and accomplish more in less time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 hover:-translate-y-1 transition-transform duration-300"
              data-testid={`card-feature-${index}`}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3
                className="font-semibold text-xl mb-3"
                data-testid={`text-feature-title-${index}`}
              >
                {feature.title}
              </h3>
              <p
                className="text-muted-foreground leading-relaxed"
                data-testid={`text-feature-description-${index}`}
              >
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
