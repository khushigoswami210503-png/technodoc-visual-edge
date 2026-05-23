import { Shield, Monitor, Zap, Database, HardDrive, Settings, CheckCircle, CheckCircle2, ArrowRight, X, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import PageTransition from "@/components/effects/PageTransition";

const services = [
  { icon: Monitor, title: "IT Consultancy & Support", slug: "it-consultancy-support", desc: "Expert guidance and hands-on support to optimize your IT infrastructure, streamline processes, and ensure seamless technology operations for your business.", features: ["Infrastructure Optimization", "Process Streamlining", "Hands-on Support", "Strategic Guidance"], color: "205", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600", fullDescription: "In today's fast-paced digital landscape, having a reliable IT partner is crucial. Our IT Consultancy & Support services are designed to help businesses of all sizes navigate complex technology challenges. We provide strategic advice to align your IT infrastructure with your business goals, ensuring scalability and efficiency.", benefits: ["Reduced downtime & increased productivity", "Optimized performance tuning", "Cost-effective infrastructure planning", "24/7 expert technical support"] },
  { icon: Database, title: "Data Storage & Management", slug: "data-storage-management", desc: "Secure and scalable solutions for storing, organizing, and managing your data, ensuring easy access, protection, and efficient handling of critical information.", features: ["Secure Storage", "Data Organization", "Information Protection", "Scalable Solutions"], color: "195", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600", fullDescription: "Data is the new oil. Our Data Storage & Management solutions ensure that your critical business information is stored securely, organized efficiently, and easily accessible when you need it. We offer both on-premise and cloud-based storage solutions tailored to your specific requirements.", benefits: ["Automated secure backups", "Diverse hybrid storage options", "Data redundancy & disaster recovery", "Granular access controls"] },
  { icon: HardDrive, title: "Computer Rental & Sales", slug: "computer-rental-sales", desc: "Flexible options for renting or purchasing high-quality computer systems and hardware, tailored to meet your business needs with reliable support.", features: ["Hardware Rental", "System Sales", "Flexible Plans", "Technical Support"], color: "215", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600", fullDescription: "Whether you need to equip a temporary workforce or upgrade your entire office, our Computer Rental & Sales service has you covered. We offer a wide range of high-performance desktops, laptops, and servers from top brands at competitive prices.", benefits: ["Flexible rental terms (Daily/Monthly)", "Latest hardware specifications", "Maintenance & replacement included", "Bulk purchase discounts"] },
  { icon: Zap, title: "Data Recovery", slug: "data-recovery", desc: "Comprehensive data recovery services that restore lost or corrupted data from various storage devices, ensuring minimal downtime and preserving critical information.", features: ["Data Restoration", "Corrupted File Recovery", "Minimal Downtime", "Expert Techniques"], color: "190", image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&q=80&w=600", fullDescription: "Data loss can be catastrophic. Our Data Recovery experts use advanced techniques to retrieve lost, corrupted, or accidentally deleted data from hard drives, SSDs, RAID arrays, and other storage media. We minimize downtime and help you get back to business quickly.", benefits: ["High success rate recovery", "Strict confidential handling", "Support for all storage devices", "Emergency express services"] },
  { icon: Shield, title: "Network Security", slug: "network-security", desc: "Protect your business with advanced network security solutions designed to defend against cyber threats, ensuring the integrity and confidentiality of your data.", features: ["Threat Defense", "Proactive Monitoring", "Data Integrity", "Robust Security"], color: "200", image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=600", fullDescription: "Cyber threats are evolving every day. Our Network Security services provide robust protection for your business against malware, ransomware, phishing, and other cyber attacks. We implement multi-layered security protocols to safeguard your network and sensitive data.", benefits: ["Real-time threat monitoring", "Intrusion detection systems", "Regular vulnerability assessments", "Next-gen firewall management"] },
  { icon: Settings, title: "IT Infrastructure", slug: "it-infrastructure", desc: "Robust and scalable IT infrastructure solutions designed to support your business operations, from hardware and software setup to network management.", features: ["Hardware Setup", "Network Management", "System Optimization", "Scalable Infrastructure"], color: "210", image: "https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=600", fullDescription: "A strong IT foundation is key to business growth. We design, implement, and manage robust IT infrastructure solutions that support your current operations and future expansion. From structured cabling to server room setup, we handle it all.", benefits: ["Scalable network architecture", "High-availability design", "Future-proof technology stack", "Comprehensive lifecycle management"] },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

type Service = typeof services[0];

/* ─── Inline Service Detail Modal ─────────────────────────────────────── */
const ServiceModal = ({ service, onClose }: { service: Service; onClose: () => void }) => {
  const Icon = service.icon;
  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <motion.div
        key="panel"
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center z-50 pointer-events-none"
      >
        <div
          className="pointer-events-auto relative w-full md:max-w-5xl md:mx-4 max-h-[92vh] md:max-h-[88vh] overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col"
          style={{
            background: "linear-gradient(145deg, hsl(220 20% 8%), hsl(220 20% 5%))",
            border: `1px solid hsl(${service.color} 100% 50% / 0.2)`,
            boxShadow: `0 0 80px hsl(${service.color} 100% 50% / 0.12), 0 30px 60px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors border border-white/10"
            aria-label="Close"
          >
            <X size={16} className="text-white" />
          </button>

          {/* Hero Image Header */}
          <div className="relative h-52 md:h-64 shrink-0 overflow-hidden rounded-t-3xl md:rounded-t-3xl">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const t = e.target as HTMLImageElement;
                t.src = "/placeholder.svg";
                t.onerror = null;
              }}
            />
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(to right, hsl(220 20% 5%), hsl(220 20% 5% / 0.75) 60%, transparent)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_20%_5%)] via-transparent to-transparent" />

            {/* Icon + Title overlay */}
            <div className="absolute bottom-6 left-6 flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-md shrink-0"
                style={{
                  background: `hsl(${service.color} 100% 50% / 0.15)`,
                  border: `1px solid hsl(${service.color} 100% 50% / 0.35)`,
                }}
              >
                <Icon size={28} style={{ color: `hsl(${service.color} 100% 70%)` }} />
              </div>
              <div>
                <span
                  className="text-xs font-semibold uppercase tracking-widest block mb-1"
                  style={{ color: `hsl(${service.color} 100% 65%)` }}
                >
                  Our Service
                </span>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white leading-tight">
                  {service.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-[2fr_1fr] gap-6 p-6 md:p-8">
            {/* Left */}
            <div className="space-y-6">
              {/* Overview */}
              <div
                className="relative p-6 rounded-2xl overflow-hidden"
                style={{ background: "hsl(220 20% 10%)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{ background: `linear-gradient(to bottom, hsl(${service.color} 100% 50%), transparent)` }}
                />
                <h3 className="text-lg font-heading font-bold mb-3 text-white">Overview</h3>
                <p className="text-muted-foreground leading-relaxed">{service.fullDescription}</p>
              </div>

              {/* Key Benefits */}
              <div>
                <h3 className="text-base font-heading font-semibold mb-4 text-white/80 uppercase tracking-wider text-sm">Key Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-xl"
                      style={{ background: "hsl(220 20% 10%)", border: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <div
                        className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: `hsl(${service.color} 100% 50% / 0.15)` }}
                      >
                        <CheckCircle2 size={12} style={{ color: `hsl(${service.color} 100% 70%)` }} />
                      </div>
                      <span className="text-sm font-medium text-foreground/90">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div
                className="relative p-6 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4"
                style={{ border: `1px solid hsl(${service.color} 100% 50% / 0.2)` }}
              >
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{ background: `linear-gradient(135deg, hsl(${service.color} 100% 50%), transparent)` }}
                />
                <div className="relative text-center sm:text-left">
                  <h4 className="text-xl font-bold font-heading text-white mb-1">Need this solution?</h4>
                  <p className="text-white/55 text-sm">Get a tailored quote for your organization.</p>
                </div>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="relative shrink-0 px-6 py-2.5 rounded-lg font-bold text-sm bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
                >
                  Start Project <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-4">
              <div
                className="p-5 rounded-2xl"
                style={{ background: "hsl(220 20% 10%)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <h3 className="font-bold font-heading mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                  <Award size={14} /> Why Choose Us
                </h3>
                <ul className="space-y-3">
                  {["13+ Years Experience", "Certified Professionals", "24/7 Support Available", "Custom Solutions", "99% Client Satisfaction"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-foreground/80 pb-3 border-b border-border/20 last:border-0 last:pb-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="p-5 rounded-2xl"
                style={{ background: "hsl(220 20% 10%)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <h3 className="font-bold font-heading mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                  <Users size={14} /> Industries
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Manufacturing", "Healthcare", "Finance", "Education", "Retail", "Logistics", "IT Services"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground border cursor-default hover:text-accent transition-colors"
                      style={{ background: "hsl(220 20% 14%)", borderColor: "rgba(255,255,255,0.06)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ─── Main Services Page ────────────────────────────────────────────── */
const Services = () => {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <PageTransition colorAccent="hsl(170 80% 50%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-services">

        {/* ===== IMMERSIVE HERO ===== */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1920"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
          </div>

          {/* Animated diagonal lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
                style={{ top: `${20 + i * 15}%`, width: '120%', left: '-10%', transform: `rotate(${-5 + i * 2}deg)` }}
                animate={{ x: ['-10%', '10%'], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </div>

          <div className="container mx-auto px-6 relative z-10 py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '80px' }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="h-1 bg-accent mb-8 rounded-full"
                />
                <span className="text-accent text-sm font-medium uppercase tracking-[0.3em] block mb-4">What We Offer</span>
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[0.95]">
                  Solutions That <span className="gradient-text-teal">Drive Growth</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  End-to-end IT solutions designed for modern enterprises. From infrastructure to security, we've got you covered.
                </p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex gap-8 mt-10 pt-8 border-t border-border/20"
                >
                  {[
                    { num: "6", label: "Core Services" },
                    { num: "150+", label: "Clients Served" },
                    { num: "99%", label: "Satisfaction" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-2xl font-bold text-accent">{s.num}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>


            </div>
          </div>
        </section>

        {/* ===== SERVICES GRID ===== */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="flex flex-col gap-20"
            >
              {services.map((service, i) => (
                <motion.div key={service.title} variants={itemVariants}>
                  {/* Clickable card — opens modal instead of navigating */}
                  <button
                    type="button"
                    onClick={() => setSelected(service)}
                    className={`w-full text-left grid lg:grid-cols-2 gap-10 items-center group ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}
                  >
                    {/* Image Side */}
                    <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="relative rounded-2xl overflow-hidden shadow-[0_0_60px_hsl(205_100%_50%_/_0.08)]">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/placeholder.svg";
                            target.onerror = null;
                          }}
                        />
                        <div
                          className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-60"
                          style={{ background: `linear-gradient(135deg, hsl(${service.color} 100% 15% / 0.8), hsl(${service.color} 100% 30% / 0.4))` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
                            style={{ background: `hsl(${service.color} 100% 50% / 0.15)`, border: `1px solid hsl(${service.color} 100% 50% / 0.3)` }}
                          >
                            <service.icon style={{ color: `hsl(${service.color} 100% 75%)` }} size={36} />
                          </div>
                        </div>
                      </div>
                      <div
                        className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                        style={{ background: `hsl(${service.color} 100% 50%)` }}
                      />
                    </div>

                    {/* Content Side */}
                    <div className={`${i % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                      <span
                        className="text-xs font-semibold uppercase tracking-[0.3em] mb-4 block"
                        style={{ color: `hsl(${service.color} 100% 62%)` }}
                      >
                        Service 0{i + 1}
                      </span>
                      <h3 className="font-heading font-bold text-3xl mb-4 text-foreground group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                      <div className={`flex flex-wrap gap-3 mb-6 ${i % 2 === 1 ? 'lg:justify-end' : ''}`}>
                        {service.features.map((f) => (
                          <span key={f} className="flex items-center gap-2 text-sm">
                            <CheckCircle size={14} style={{ color: `hsl(${service.color} 100% 62%)` }} />
                            <span className="text-muted-foreground">{f}</span>
                          </span>
                        ))}
                      </div>
                      <span
                        className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all duration-300"
                        style={{ color: `hsl(${service.color} 100% 62%)` }}
                      >
                        Learn More <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

      </div>

      {/* ===== INLINE SERVICE DETAIL MODAL ===== */}
      {selected && (
        <ServiceModal service={selected} onClose={() => setSelected(null)} />
      )}

    </PageTransition>
  );
};

export default Services;
