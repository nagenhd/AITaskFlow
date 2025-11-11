import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import avatar1 from "@assets/generated_images/Female_testimonial_avatar_60e96eb8.png";
import avatar2 from "@assets/generated_images/Male_testimonial_avatar_one_89a1ba7a.png";
import avatar3 from "@assets/generated_images/Female_testimonial_avatar_two_c7e3c5a5.png";

const testimonials = [
  {
    quote:
      "TaskFlow AI has completely transformed how our team manages projects. The smart scheduling feature alone has saved us countless hours every week.",
    name: "Sarah Chen",
    title: "Product Manager",
    company: "TechCorp",
    avatar: avatar1,
  },
  {
    quote:
      "The intelligent prioritization is a game-changer. It feels like having a personal assistant who actually understands what needs to be done first.",
    name: "Michael Rodriguez",
    title: "Engineering Lead",
    company: "InnovateLabs",
    avatar: avatar2,
  },
  {
    quote:
      "I've tried many task management tools, but none come close to TaskFlow AI. The automated reminders are smart and never intrusive. Highly recommended!",
    name: "Emily Watson",
    title: "Startup Founder",
    company: "GrowthHub",
    avatar: avatar3,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-display font-bold text-4xl md:text-5xl mb-4"
            data-testid="text-testimonials-headline"
          >
            Loved by Teams Worldwide
          </h2>
          <p
            className="text-muted-foreground text-lg"
            data-testid="text-testimonials-description"
          >
            See what our users have to say about TaskFlow AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8"
              data-testid={`card-testimonial-${index}`}
            >
              <p
                className="text-foreground mb-6 leading-relaxed"
                data-testid={`text-testimonial-quote-${index}`}
              >
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <Avatar data-testid={`avatar-${index}`}>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p
                    className="font-semibold"
                    data-testid={`text-testimonial-name-${index}`}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    className="text-sm text-muted-foreground"
                    data-testid={`text-testimonial-title-${index}`}
                  >
                    {testimonial.title}, {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-6 font-medium">
            Trusted by leading teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            <div className="text-2xl font-bold text-muted-foreground">Acme Corp</div>
            <div className="text-2xl font-bold text-muted-foreground">TechFlow</div>
            <div className="text-2xl font-bold text-muted-foreground">DataSync</div>
            <div className="text-2xl font-bold text-muted-foreground">CloudNine</div>
            <div className="text-2xl font-bold text-muted-foreground">Nexus</div>
          </div>
        </div>
      </div>
    </section>
  );
}
