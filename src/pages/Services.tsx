import { Shield, Cloud, Code, Monitor, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";

const services = [
  {
    icon: Shield,
    title: "Network Security",
    desc: "Protect your business with our enterprise-grade network security solutions. We offer firewall management, intrusion detection, vulnerability assessments, and 24/7 threat monitoring.",
    features: ["Firewall Management", "Intrusion Detection", "Vulnerability Assessment", "24/7 Monitoring"],
  },
  {
    icon: Cloud,
    title: "Cloud Storage",
    desc: "Scalable and secure cloud infrastructure tailored to your needs. Migrate seamlessly, store reliably, and access your data from anywhere with enterprise-level encryption.",
    features: ["Cloud Migration", "Data Encryption", "Auto Scaling", "Disaster Recovery"],
  },
  {
    icon: Code,
    title: "Software Development",
    desc: "Custom software solutions built with cutting-edge technologies. From web applications to enterprise platforms, we deliver quality code that scales.",
    features: ["Web Applications", "API Development", "Enterprise Platforms", "Mobile Solutions"],
  },
  {
    icon: Monitor,
    title: "IT Consultancy",
    desc: "Strategic technology guidance from our team of seasoned experts. We help you make informed decisions about your IT infrastructure, digital transformation, and tech investments.",
    features: ["Digital Strategy", "Tech Audits", "Infrastructure Planning", "Compliance"],
  },
  {
    icon: Zap,
    title: "Laptop & Desktop Support",
    desc: "Comprehensive hardware support and maintenance for your organization. From setup to troubleshooting, we keep your devices running at peak performance.",
    features: ["Hardware Setup", "Maintenance", "Troubleshooting", "Asset Management"],
  },
];

const Services = () => {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">What We Offer</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
                Our <span className="gradient-text">Services</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                End-to-end IT solutions designed for modern enterprises.
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-8">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <GlassCard className="p-8 md:p-10 group">
                  <div className="grid md:grid-cols-[auto_1fr_auto] gap-8 items-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-500">
                      <service.icon className="text-accent transition-transform duration-500 group-hover:rotate-12" size={32} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl mb-2">{service.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((f) => (
                          <span key={f} className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      className="hidden md:flex w-12 h-12 rounded-xl bg-muted/50 items-center justify-center text-muted-foreground hover:bg-accent/20 hover:text-accent transition-all"
                    >
                      <ArrowRight size={20} />
                    </Link>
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
            <GlassCard className="p-12 text-center" tilt={false}>
              <h2 className="text-3xl font-heading font-bold mb-4">Need a Custom Solution?</h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Contact us today and let's build the perfect technology solution for your business.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold magnetic-btn hover:shadow-[0_0_30px_hsl(200_100%_60%_/_0.3)] transition-all duration-300"
              >
                Get in Touch <ArrowRight size={18} />
              </Link>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Services;
