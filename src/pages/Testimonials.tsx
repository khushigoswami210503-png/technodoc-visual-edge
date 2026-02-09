import { Star, Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "CTO, LogiFreight India",
    text: "TechnoDoc Solutions completely transformed our IT infrastructure. Their network security implementation reduced our vulnerability exposure by 80%. Their team is incredibly responsive and professional.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    role: "Director, DesignCraft Studios",
    text: "The cloud migration was seamless and our team's productivity skyrocketed by 40%. TechnoDoc's expertise and attention to detail made what seemed like a daunting process incredibly smooth.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "CFO, FinanceFirst Corp",
    text: "Reliable, professional, and always ahead of the curve. TechnoDoc has been our technology partner for 5 years and they continue to exceed our expectations with every project.",
    rating: 5,
  },
  {
    name: "Ananya Rao",
    role: "CEO, TravelVista Global",
    text: "Their custom booking platform increased our online conversions by 60%. The software is robust, user-friendly, and scales perfectly during peak travel seasons. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sanjay Patel",
    role: "IT Manager, QuickShip Logistics",
    text: "The 24/7 support alone is worth every penny. Our downtime has dropped to nearly zero since partnering with TechnoDoc. Their proactive approach to maintenance is outstanding.",
    rating: 5,
  },
  {
    name: "Meera Krishnan",
    role: "Founder, KreativeHub",
    text: "TechnoDoc built us a custom project management tool that perfectly fits our design workflow. Their developers truly understood our needs and delivered beyond expectations.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Testimonials</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
                Client <span className="gradient-text">Stories</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Hear from the businesses we've helped transform with smart technology.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <GlassCard className="p-8 h-full flex flex-col">
                  <Quote className="text-accent/30 mb-4" size={32} />
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="text-accent fill-accent" size={14} />
                    ))}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground">{t.name}</p>
                    <p className="text-accent text-xs">{t.role}</p>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
