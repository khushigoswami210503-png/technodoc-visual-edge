import { Link } from "react-router-dom";
import { Star, Quote, ArrowRight, Users, Award, Heart } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const testimonials = [
  { name: "Mr. Mehul Vyas", role: "Business Client", text: "Mr. Viral Shah and Technodoc Solutions provided exceptional service, resolving our email, network, and ISP issues quickly and thoroughly. When my laptop's OS update caused problems right before a trip, Mr. Viral offered prompt remote support and fully repaired it before my return. Highly satisfied with their dedication!", rating: 5, initials: "MV", color: "200" },
  { name: "Mr. Harsh Yadav", role: "Factory Owner", text: "Technodoc Solutions provided exceptional service setting up surveillance for our factory in Changodar. Despite a busy schedule, Mr. Viral Shah personally oversaw every detail. His team efficiently covered our facility with minimal cameras and even coordinated internet setup. Highly recommend Mr. Viral Shah and Technodoc Solutions!", rating: 5, initials: "HY", color: "170" },
  { name: "Mr. Romil Mehta", role: "Professional Client", text: "Technodoc Solutions' proactive team approach to IT challenges saved my show when I forgot my data. Their suggestion to back up files on the cloud kept me stress-free and my work on track. For reliable and forward-thinking tech solutions, I highly recommend Technodoc Solutions to anyone needing IT support!", rating: 5, initials: "RM", color: "260" },
  { name: "Mr. Parichay Shah", role: "Business Client", text: "I have been thoroughly impressed with the level of service and expertise provided by Technodoc Solutions. Their team went above and beyond to understand our business needs and deliver a custom solution. I highly recommend them to anyone looking for top-notch technology solutions.", rating: 5, initials: "PS", color: "220" },
  { name: "Mr. Kankshil Parikh", role: "Professional Client", text: "Just before my wedding, my laptop's screen cracked, and I was in urgent need of repairs. I contacted Technodoc Solutions, and within 24 hours, they had arranged a new screen, picked up my laptop, and delivered it back to my office. Their quick, reliable service exceeded expectations. Their dedication is unmatched!", rating: 5, initials: "KP", color: "330" },
  { name: "CS Jaymeen Trivedi", role: "Consultant", text: "I had travel plans for over a month and needed a reliable solution to manage my work remotely. Mr. Viral Shah of Technodoc Solutions provided a cost-effective, high-quality system that worked seamlessly during my trip to Australia. UNBEATABLE prices with excellent service!", rating: 5, initials: "JT", color: "30" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const Testimonials = () => {
  return (
    <PageTransition colorAccent="hsl(45 95% 55%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-testimonials">

        {/* ===== HERO — Social Proof Banner ===== */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Warm gradient background — different from other pages */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920"
              alt="Testimonials Hero"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220_60%_8%)] via-[hsl(260_40%_12%)] to-background" />
            <div className="absolute inset-0 dot-pattern opacity-10" />
          </div>

          {/* Floating quote marks */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[
              { top: '15%', left: '5%', size: 120, delay: 0 },
              { top: '60%', right: '8%', size: 80, delay: 1 },
              { top: '40%', left: '80%', size: 60, delay: 2 },
            ].map((q, i) => (
              <motion.div
                key={i}
                className="absolute text-accent/[0.04] font-heading font-bold select-none"
                style={{ top: q.top, left: q.left || undefined, right: (q as any).right || undefined, fontSize: q.size }}
                animate={{ y: [0, -15, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              >
                "
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex items-center justify-center gap-6 mb-10"
              >
                {[
                  { icon: Users, label: "150+ Clients", color: "hsl(200 100% 62%)" },
                  { icon: Star, label: "4.8 Rating", color: "hsl(45 100% 62%)" },
                  { icon: Heart, label: "99% Happy", color: "hsl(340 80% 62%)" },
                ].map((badge) => (
                  <div key={badge.label} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/20 bg-white/[0.03] backdrop-blur-sm">
                    <badge.icon size={14} style={{ color: badge.color }} />
                    <span className="text-xs font-medium text-muted-foreground">{badge.label}</span>
                  </div>
                ))}
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[0.95]">
                Real Stories from <span className="gradient-text-gold">Real Clients</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Don't just take our word for it. Here's what our partners have to say about working with Technodoc Solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===== TESTIMONIALS — Masonry-Style Cards ===== */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
              className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]"
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  variants={itemVariants}
                  className="break-inside-avoid mb-6"
                >
                  <div className="dimension-card p-8 group hover:border-accent/20 transition-all duration-500 relative overflow-hidden">
                    {/* Subtle colored accent line at top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                      style={{ background: `linear-gradient(90deg, transparent, hsl(${t.color} 80% 60%), transparent)` }}
                    />

                    {/* Quote icon */}
                    <Quote
                      className="mb-4 transition-all duration-500"
                      style={{ color: `hsl(${t.color} 70% 55% / 0.25)` }}
                      size={28}
                    />

                    {/* Text */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.text}"</p>

                    {/* Stars */}
                    <div className="flex gap-1 mb-5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="fill-amber-400 text-amber-400" size={14} />
                      ))}
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border/10">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ background: `linear-gradient(135deg, hsl(${t.color} 70% 40%), hsl(${t.color} 70% 55%))` }}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-foreground group-hover:text-accent transition-colors duration-300">{t.name}</p>
                        <p className="text-xs text-muted-foreground/70">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== CTA — Join Our Happy Clients ===== */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent" />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="dimension-card p-12 md:p-16 text-center max-w-3xl mx-auto relative overflow-hidden"
            >
              {/* Background pattern */}
              <div className="absolute inset-0 dot-pattern opacity-10" />

              <div className="relative z-10">
                <Award className="text-accent mx-auto mb-6" size={48} />
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  Ready to Be Our Next <span className="gradient-text-gold">Success Story</span>?
                </h2>
                <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
                  Join 150+ businesses that trusted Technodoc to transform their IT infrastructure.
                </p>
                <Link
                  to="/contact"
                  className="btn-dimension inline-flex items-center gap-2 px-10 py-5 text-base"
                >
                  <span className="relative z-10 flex items-center gap-2">Start Your Journey <ArrowRight size={18} /></span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Testimonials;
