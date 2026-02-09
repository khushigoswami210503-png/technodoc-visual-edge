import { Target, Eye, Users, Globe, Award, Briefcase } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";
import CountUp from "@/components/CountUp";

const industries = [
  { icon: Briefcase, name: "Logistics Companies" },
  { icon: Target, name: "Design Firms" },
  { icon: Globe, name: "Finance Firms" },
  { icon: Award, name: "Travel Agencies" },
];

const About = () => {
  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="section-padding">
        <div className="container mx-auto text-center">
          <ScrollReveal>
            <span className="text-accent text-sm font-medium uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
              13 Years of <span className="gradient-text">Innovation</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Since our inception, TechnoDoc Solutions has been empowering businesses with reliable, cutting-edge technology solutions that drive growth and security.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 13, suffix: "+", label: "Years in Business" },
              { value: 500, suffix: "+", label: "Projects Completed" },
              { value: 150, suffix: "+", label: "Happy Clients" },
              { value: 24, suffix: "/7", label: "Support Available" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <GlassCard className="p-8 text-center">
                  <div className="text-3xl md:text-4xl font-heading font-bold text-accent neon-text">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container mx-auto grid md:grid-cols-2 gap-8">
          <ScrollReveal direction="left">
            <GlassCard className="p-10 h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Target className="text-accent" size={28} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver enterprise-grade IT solutions that empower businesses to thrive in the digital age. We combine technical expertise with strategic insight to create technology ecosystems that are secure, scalable, and future-ready.
              </p>
            </GlassCard>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <GlassCard className="p-10 h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Eye className="text-accent" size={28} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted IT partner for enterprises across India and beyond, setting the standard for innovation, reliability, and client satisfaction in the technology services industry.
              </p>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Industries We Serve</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3">Trusted Across Sectors</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.name} delay={i * 0.1}>
                <GlassCard className="p-8 text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <ind.icon className="text-accent" size={28} />
                  </div>
                  <h4 className="font-heading font-semibold text-foreground">{ind.name}</h4>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Lead */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <GlassCard className="p-10 md:p-16 text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 rounded-full bg-primary/30 flex items-center justify-center mx-auto mb-6">
                <Users className="text-accent" size={36} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-2">Dhwani Panchal</h3>
              <p className="text-accent text-sm mb-4">Contact Person</p>
              <p className="text-muted-foreground leading-relaxed">
                Leading our client relations with a passion for connecting businesses with the right technology solutions. Get in touch to explore how we can help your organization grow.
              </p>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default About;
