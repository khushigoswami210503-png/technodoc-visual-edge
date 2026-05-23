import { Link } from "react-router-dom";
import { Target, Eye, Users, Shield, Globe, Award, Briefcase, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";
import CountUp from "@/components/CountUp";

const industries = [
  { icon: Briefcase, name: "SME Businesses", desc: "Tailored solutions for growing companies" },
  { icon: Target, name: "Consulting Firms", desc: "Strategic IT infrastructure support" },
  { icon: Globe, name: "Enterprise Hubs", desc: "Scalable systems for large organizations" },
  { icon: Award, name: "Retail Sectors", desc: "Technology to enhance retail operations" },
];

const timeline = [
  { year: "2013", title: "Founded", desc: "TechnoDoc Solutions was established in Ahmedabad, Gujarat, India" },
  { year: "2016", title: "100 Clients", desc: "Reached our first hundred satisfied clients milestone" },
  { year: "2019", title: "National Expansion", desc: "Extended services across India with 24/7 support" },
  { year: "2022", title: "International Reach", desc: "Began serving international clients across time zones" },
  { year: "2025", title: "500+ Projects", desc: "Celebrating over 500 successful project deliveries" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const About = () => {
  return (
    <PageTransition colorAccent="hsl(260 85% 65%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-about">

        {/* ===== HERO — Side-by-Side with Image ===== */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          {/* Unique warm gradient — amber/gold tinted */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220_50%_8%)] via-[hsl(30_20%_10%)] to-background" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(30_40%_20%)] rounded-l-full blur-[200px] opacity-10" />
          </div>

          <div className="container mx-auto px-6 relative z-10 py-32">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '60px' }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="h-1 bg-accent mb-8 rounded-full"
                />
                <span className="text-accent text-sm font-medium uppercase tracking-[0.3em] block mb-4">Our Story</span>
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[0.95]">
                  13+ Years of <span className="gradient-text-purple">Innovation</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                  Welcome to Technodoc Solutions. We are a team of experts in IT who help businesses with their technology needs. We do things like managing networks and servers, setting up software and hardware, and protecting against cyber attacks.
                </p>

                {/* Trust indicators */}
                <div className="grid grid-cols-2 gap-4">
                  {["Certified Experts", "24/7 Support", "Global Reach", "Result Oriented"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-accent shrink-0" />
                      <span className="text-sm text-foreground font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Image Card Stack */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                {/* Main image */}
                <div className="relative rounded-2xl overflow-hidden border border-border/30 shadow-[0_0_60px_hsl(205_100%_50%_/_0.1)]">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                    alt="TechnoDoc Solutions engineering team"
                    className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-accent/5" />
                </div>

                {/* Floating stat card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
                  className="absolute -bottom-6 -left-6 dimension-card p-5 border-accent/20 backdrop-blur-md bg-background/90"
                >
                  <div className="text-3xl font-heading font-bold text-accent">99%</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Client Satisfaction</div>
                </motion.div>

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.5, type: "spring" }}
                  className="absolute -top-4 -right-4 dimension-card p-4 border-accent/20 backdrop-blur-md bg-background/90"
                >
                  <Award className="text-accent" size={24} />
                </motion.div>

                {/* Glow */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/10 rounded-full blur-[80px]" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== STATS — Horizontal Bar ===== */}
        <section className="py-6 relative">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: 13, suffix: "+", label: "Years in Business" },
                { value: 500, suffix: "+", label: "Projects Completed" },
                { value: 150, suffix: "+", label: "Happy Clients" },
                { value: 24, suffix: "/7", label: "Support Available" },
              ].map((stat) => (
                <Link key={stat.label} to="/contact">
                  <div className="dimension-card p-6 text-center group hover:border-accent/20 transition-all duration-500">
                    <div className="text-3xl font-heading font-bold text-accent group-hover:scale-110 transition-transform duration-500">
                      <CountUp end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted-foreground text-xs mt-1.5 uppercase tracking-wider">{stat.label}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TIMELINE — Company Journey ===== */}
        <section className="py-20 relative overflow-hidden">
          {/* Background Image - Dashboard/Analytics */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1920"
              alt=""
              className="w-full h-full object-cover opacity-20"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
          </div>

          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent hidden md:block" />
          </div>
          <div className="container mx-auto px-6 max-w-4xl relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <span className="text-accent text-sm font-medium uppercase tracking-[0.2em] block mb-4">Our Journey</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">Growing <span className="gradient-text-purple">Together</span></h2>
            </motion.div>

            <div className="flex flex-col gap-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="dimension-card p-6 group hover:border-accent/20 transition-all duration-500">
                      <h3 className="font-heading font-bold text-lg text-foreground group-hover:text-accent transition-colors mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex flex-col items-center shrink-0">
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                      <span className="text-accent text-xs font-bold">{item.year}</span>
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== MISSION & VISION ===== */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              src={`${import.meta.env.BASE_URL}about_mission_vision_abstract.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Link to="/services">
                <div className="dimension-card p-10 h-full group relative overflow-hidden">
                  {/* Unique gradient overlay */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent opacity-40 group-hover:opacity-80 transition-opacity" />
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:shadow-[0_0_25px_hsl(205_100%_62%_/_0.15)] transition-all duration-500">
                    <Target className="text-accent" size={28} />
                  </div>
                  <h3 className="font-heading font-bold text-2xl mb-4 text-foreground group-hover:text-accent transition-colors">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To deliver enterprise-grade IT solutions that empower businesses to thrive in the digital age. We combine technical expertise with strategic insight to create technology ecosystems that are secure, scalable, and future-ready.
                  </p>
                </div>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Link to="/services">
                <div className="dimension-card p-10 h-full group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(260_80%_60%)] via-[hsl(260_60%_50%_/_0.5)] to-transparent opacity-40 group-hover:opacity-80 transition-opacity" />
                  <div className="w-14 h-14 rounded-2xl bg-[hsl(260_80%_60%_/_0.1)] flex items-center justify-center mb-6 group-hover:bg-[hsl(260_80%_60%_/_0.2)] group-hover:shadow-[0_0_25px_hsl(260_80%_60%_/_0.15)] transition-all duration-500">
                    <Eye className="text-[hsl(260_80%_60%)]" size={28} />
                  </div>
                  <h3 className="font-heading font-bold text-2xl mb-4 text-foreground group-hover:text-[hsl(260_80%_60%)] transition-colors">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted IT partner for enterprises, setting the standard for innovation, reliability, and client satisfaction in the technology services industry.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ===== INDUSTRIES ===== */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-secondary/10" />
          <div className="container mx-auto px-6 relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="text-center mb-16">
                <span className="text-accent text-sm font-medium uppercase tracking-[0.2em] block mb-4">Industries We Serve</span>
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">Trusted Across <span className="gradient-text-purple">Sectors</span></h2>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {industries.map((ind) => (
                  <motion.div key={ind.name} variants={itemVariants}>
                    <Link to="/services">
                      <div className="dimension-card p-8 text-center group hover:border-accent/20 transition-all duration-500">
                        <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 group-hover:shadow-[0_0_25px_hsl(205_100%_62%_/_0.15)] transition-all duration-500">
                          <ind.icon className="text-accent" size={28} />
                        </div>
                        <h4 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors mb-1">{ind.name}</h4>
                        <p className="text-xs text-muted-foreground">{ind.desc}</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </PageTransition>
  );
};

export default About;
