import { Link } from "react-router-dom";
import { Shield, Cloud, ArrowRight, Users, Award, Globe, Zap, Monitor, ChevronRight, Database, HardDrive, Settings, Activity, Cpu, Server, Clock } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const services = [
  { icon: Monitor, title: "IT Support", slug: "it-consultancy-support", desc: "Expert guidance to optimize infrastructure.", color: "205" },
  { icon: Database, title: "Data Storage", slug: "data-storage-management", desc: "Secure solutions for critical information.", color: "195" },
  { icon: Shield, title: "Network Security", slug: "network-security", desc: "Advanced defense against cyber threats.", color: "200" },
  { icon: Server, title: "Infrastructure", slug: "it-infrastructure", desc: "Scalable hardware and network setup.", color: "210" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const Index = () => {
  return (
    <PageTransition colorAccent="hsl(205 100% 62%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-home">

        {/* ===== HERO — Command Center ===== */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          {/* Background: Digital Map / Grid */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[#020617]" />
            <div
              className="absolute inset-0 opacity-60 mix-blend-soft-light"
              style={{
                backgroundImage: `url(${import.meta.env.BASE_URL}service_infrastructure_server_room.png)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, hsl(205 100% 62% / 0.15), transparent 70%)',
              }}
            />
            {/* Animated Grid Floor */}
            <div
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, hsl(205 100% 62% / 0.2) 1px, transparent 1px),
                  linear-gradient(to bottom, hsl(205 100% 62% / 0.2) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
                transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
                transformOrigin: 'top center',
              }}
            />
          </div>

          {/* Floating UI Elements */}
          <motion.div
            className="absolute top-32 left-10 hidden lg:block"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Link to="/services/it-infrastructure" className="block cursor-pointer group">
              <div className="dimension-card p-4 w-48 border-accent/20 bg-background/50 backdrop-blur-sm hover:border-accent/50 hover:bg-background/70 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(205,100%,62%,0.2)]">
                <div className="text-[10px] text-accent font-mono mb-2 uppercase tracking-widest">System Status</div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-medium text-foreground">All Systems Online</span>
                </div>
                <div className="w-full h-px bg-accent/20 my-2" />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Uptime</span>
                  <span className="text-accent">99.99%</span>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            className="absolute bottom-32 right-10 hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <Link to="/services/network-security" className="block cursor-pointer group">
              <div className="dimension-card p-4 w-48 border-accent/20 bg-background/50 backdrop-blur-sm hover:border-accent/50 hover:bg-background/70 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(205,100%,62%,0.2)]">
                <div className="text-[10px] text-accent font-mono mb-2 uppercase tracking-widest">Active Threats</div>
                <div className="flex items-center gap-2 mb-1">
                  <Shield size={12} className="text-accent" />
                  <span className="text-xs font-medium text-foreground">Zero Detected</span>
                </div>
                <div className="w-full h-1 bg-accent/10 rounded-full mt-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Main Content */}
          <div className="relative z-10 container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-8 shadow-[0_0_20px_hsl(205_100%_62%_/_0.2)]">
                <Activity size={12} className="animate-pulse" />
                System Operational
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-8xl font-heading font-bold mb-2 leading-[1] tracking-tight text-white"
            >
              TechnoDoc
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-7xl font-heading font-black mb-6 leading-[1] tracking-tight text-blue-400"
            >
              Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light"
            >
              A Doctor For Your Technology. Strategic IT solutions, cybersecurity, and infrastructure management for modern enterprises.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-5 justify-center"
            >
              {/* ── Primary CTA: Initialize Project ── */}
              <Link
                to="/contact"
                className="btn-uiverse-glow group relative inline-flex items-center gap-3 px-8 py-4 font-bold text-sm tracking-widest transition-all duration-300 hover:scale-[1.03]"
              >
                <Zap size={16} className="relative z-10 shrink-0" />
                <span className="relative z-10">INITIALIZE PROJECT</span>
              </Link>

              {/* ── Secondary CTA: Explore System ── */}
              <Link
                to="/services"
                className="btn-uiverse-glow group relative inline-flex items-center gap-3 px-8 py-4 font-bold text-sm tracking-widest transition-all duration-300 hover:scale-[1.03]"
              >
                <span className="relative z-10">EXPLORE SYSTEM</span>
                <ChevronRight size={16} className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ===== FEATURE CARDS — "Holographic" Panels ===== */}
        <section className="py-20 -mt-20 relative z-20">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-4">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                >
                  <Link to={`/services/${service.slug}`}>
                    <div className="glass-card p-6 h-full border-t-2 border-t-accent/50 hover:border-t-accent hover:bg-accent/5 transition-all duration-300 group">
                      <service.icon className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300" size={24} />
                      <h3 className="font-heading font-bold text-foreground text-lg mb-2">{service.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{service.desc}</p>
                      <div className="mt-4 w-6 h-6 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT — "Data Visualization" Style ===== */}
        <section className="section-padding relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="text-xs font-mono text-accent mb-2">:: SYSTEM INFO ::</div>
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                  Optimizing Your <span className="gradient-text">Digital Core</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  TechnoDoc Solutions isn't just an IT provider; we are the architects of your digital stability. Like a specialized surgeon for technology, we diagnose, treat, and optimize your business infrastructure.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: "Experience", value: "13+", icon: Clock },
                    { label: "Active Clients", value: "150+", icon: Users },
                    { label: "Projects", value: "500+", icon: Database },
                    { label: "Reliability", value: "99%", icon: Award },
                  ].map((stat) => (
                    <div key={stat.label} className="border border-border/40 p-4 bg-secondary/10">
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon size={16} className="text-accent" />
                        <div className="w-2 h-2 rounded-full bg-accent/50" />
                      </div>
                      <div className="text-2xl font-mono font-bold text-foreground">{stat.value}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                {/* Tech/Abstract Image */}
                <div className="relative rounded-none border-2 border-accent/20 p-2">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />

                  <img
                    src={`${import.meta.env.BASE_URL}service_security_cyber_shield.png`}
                    alt="Cybersecurity Defense"
                    className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700"
                  />

                  {/* Overlay scan line */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-transparent h-[10%] w-full animate-scan" style={{ animation: 'scan 3s linear infinite' }} />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== CLIENTS — "Network Nodes" ===== */}
        <section className="py-20 border-t border-border/20 bg-secondary/5">
          <div className="container mx-auto px-6 text-center">
            <p className="text-xs font-mono text-muted-foreground mb-10 uppercase tracking-[0.3em]">/// Trusted Network nodes ///</p>
            <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <Cpu size={24} className="text-foreground" />
                  <span className="text-xl font-heading font-bold text-foreground">CLIENT_0{i}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA — "System Upgrade" ===== */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-accent">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')] opacity-20 bg-cover bg-center mix-blend-overlay" />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-8 tracking-tight">
              SYSTEM UPGRADE AVAILABLE
            </h2>
            <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 font-light">
              Your business infrastructure requires optimization for maximum performance. Initiate connection with Technodoc headquarters.
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-5 bg-white text-accent font-bold text-lg tracking-widest hover:bg-white/90 transition-colors uppercase skew-x-[-10deg]"
            >
              <span className="block skew-x-[10deg]">Connect Now</span>
            </Link>
          </div>
        </section>

      </div>
    </PageTransition>
  );
};

export default Index;
