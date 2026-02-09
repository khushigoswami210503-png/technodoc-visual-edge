import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Cloud, Code, ArrowRight, Users, Award, Globe, Zap, Monitor, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";
import CountUp from "@/components/CountUp";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Shield, title: "Network Security", desc: "Enterprise-grade protection for your digital infrastructure." },
  { icon: Cloud, title: "Cloud Storage", desc: "Scalable, secure cloud solutions for modern businesses." },
  { icon: Code, title: "Software Development", desc: "Custom software tailored to your business needs." },
  { icon: Monitor, title: "IT Consultancy", desc: "Strategic technology guidance from industry experts." },
  { icon: Zap, title: "Hardware Support", desc: "Comprehensive laptop and desktop maintenance." },
];

const stats = [
  { value: 13, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 150, suffix: "+", label: "Active Clients" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const testimonials = [
  { name: "Rajesh Sharma", role: "CTO, LogiFreight India", text: "TechnoDoc transformed our entire IT infrastructure. Their network security solutions are world-class." },
  { name: "Priya Mehta", role: "Director, DesignCraft Studios", text: "The cloud migration was seamless. Our team's productivity increased by 40% after the transition." },
  { name: "Vikram Singh", role: "CFO, FinanceFirst Corp", text: "Reliable, professional, and always ahead of the curve. TechnoDoc is our go-to technology partner." },
];

const Index = () => {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-accent text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              13+ Years of Excellence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight mb-6"
          >
            Powering Businesses
            <br />
            Through <span className="gradient-text">Smart Technology</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Network Security • Cloud Storage • Software Solutions
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold magnetic-btn hover:shadow-[0_0_30px_hsl(200_100%_60%_/_0.3)] transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get Free Consultation <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 rounded-xl border border-border text-foreground font-semibold hover:bg-muted/30 transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Services <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-accent" />
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Our Services</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mt-3">
                Comprehensive IT Solutions
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <GlassCard className="p-8 h-full group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-500">
                    <service.icon className="text-accent transition-transform duration-500 group-hover:rotate-12" size={28} />
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why TechnoDoc */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-6">
                Trusted by Leading Enterprises Across India
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                For 13 years, TechnoDoc Solutions has been at the forefront of IT innovation, delivering cutting-edge solutions to logistics companies, design firms, financial institutions, and travel agencies worldwide.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: Users, text: "Dedicated team of certified IT professionals" },
                  { icon: Award, text: "Industry-recognized security certifications" },
                  { icon: Globe, text: "National and international client portfolio" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-accent" />
                    </div>
                    <span className="text-foreground text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <GlassCard key={stat.label} className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-heading font-bold text-accent neon-text">
                      <CountUp end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
                  </GlassCard>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Testimonials</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mt-3">What Our Clients Say</h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.15}>
                <GlassCard className="p-8 h-full flex flex-col">
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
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

      {/* CTA */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <GlassCard className="p-12 md:p-16 text-center" tilt={false}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Ready to Transform Your Business?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Let's discuss how TechnoDoc Solutions can elevate your technology infrastructure.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold magnetic-btn hover:shadow-[0_0_30px_hsl(200_100%_60%_/_0.3)] transition-all duration-300"
              >
                Get Free Consultation <ArrowRight size={18} />
              </Link>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
