import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, HelpCircle, ArrowRight, Search, MessageCircle } from "lucide-react";
import PageTransition from "@/components/effects/PageTransition";

const faqCategories = [
  { id: "all", label: "All Questions" },
  { id: "general", label: "General" },
  { id: "services", label: "Services" },
  { id: "support", label: "Support" },
];

const faqs = [
  { q: "What industries does Technodoc Solutions serve?", a: "We specialize in serving SME businesses, consulting firms, and enterprise hubs. Our solutions are flexible and can be adapted to any industry that requires robust IT infrastructure.", category: "general" },
  { q: "How does your network security service protect my business?", a: "We offer a multi-layered approach including firewall management, intrusion detection systems, real-time threat monitoring, vulnerability assessments, and employee security training to ensure comprehensive protection.", category: "services" },
  { q: "Can you help with cloud migration?", a: "Absolutely. We handle the entire migration process — from assessment and planning to execution and post-migration support. We ensure zero downtime and complete data integrity throughout the process.", category: "services" },
  { q: "What is the typical timeline for a software development project?", a: "Timelines vary based on project scope. A typical MVP takes 4-8 weeks, while full enterprise solutions can take 3-6 months. We provide detailed timelines during our initial consultation.", category: "services" },
  { q: "Do you offer 24/7 support?", a: "Yes, we provide round-the-clock support for all our enterprise clients. Our dedicated support team ensures that any issues are resolved promptly to minimize business disruption.", category: "support" },
  { q: "How do I get started with Technodoc?", a: "Simply reach out through our contact form or call us at +91 9825027360. We'll schedule a consultation to understand your needs and propose the best solution for your business.", category: "general" },
  { q: "What makes Technodoc different from other IT companies?", a: "With 13+ years of experience, certified professionals, and a client-first approach, we deliver solutions that are not just technically sound but also aligned with your business objectives. Our 99% client satisfaction rate speaks for itself.", category: "general" },
  { q: "Do you work with international clients?", a: "Yes, we serve both national and international clients. Our team is equipped to handle projects across different time zones and compliance requirements.", category: "support" },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition colorAccent="hsl(280 75% 60%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-faq">

        {/* ===== HERO — Clean, Minimal, Different ===== */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          {/* Background: FAQ Theme Image */}
          <div className="absolute inset-0">
            <img
              src={`${import.meta.env.BASE_URL}faq_hero_3d_abstract.png`}
              alt="FAQ Help Support"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[hsl(190_50%_8%)] via-background to-background" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[hsl(190_60%_25%)] rounded-full blur-[150px] opacity-10" />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-3xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-8"
              >
                <HelpCircle className="text-accent" size={36} />
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[0.95]">
                How Can We <span className="gradient-text-violet">Help?</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
                Find answers to the most common questions about our services, support, and processes.
              </p>

              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="max-w-lg mx-auto relative"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-holographic pl-12 text-center"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== FAQ CONTENT ===== */}
        <section className="py-16 relative overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={`${import.meta.env.BASE_URL}faq_hero_3d_abstract.png`}
              alt=""
              className="w-full h-full object-cover opacity-60"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
          </div>

          <div className="container mx-auto px-6 max-w-3xl relative z-10">

            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2 justify-center mb-12"
            >
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === cat.id
                    ? "bg-accent/15 border-accent/30 text-accent shadow-[0_0_20px_hsl(205_100%_62%_/_0.1)]"
                    : "bg-transparent border-border/20 text-muted-foreground hover:text-foreground hover:border-border/40"
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>

            {/* FAQ Items — Custom Accordion */}
            <div className="flex flex-col gap-3">
              <AnimatePresence mode="popLayout">
                {filteredFaqs.map((faq, i) => (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    layout
                  >
                    <div
                      className={`dimension-card overflow-hidden transition-all duration-500 ${openIndex === i ? "border-accent/25 shadow-[0_0_30px_hsl(205_100%_62%_/_0.06)]" : ""
                        }`}
                    >
                      <button
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 text-left group"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <span className={`text-xs font-mono transition-colors duration-300 ${openIndex === i ? 'text-accent' : 'text-muted-foreground/40'}`}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className={`font-heading font-medium text-sm md:text-base transition-colors duration-300 ${openIndex === i ? 'text-accent' : 'text-foreground group-hover:text-accent'}`}>
                            {faq.q}
                          </span>
                        </div>
                        <motion.div
                          animate={{ rotate: openIndex === i ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="shrink-0 ml-4"
                        >
                          <ChevronDown size={18} className={`transition-colors duration-300 ${openIndex === i ? 'text-accent' : 'text-muted-foreground'}`} />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {openIndex === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 pl-16">
                              <div className="h-px bg-gradient-to-r from-accent/20 via-accent/10 to-transparent mb-4" />
                              <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredFaqs.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <HelpCircle className="text-muted-foreground/30 mx-auto mb-4" size={48} />
                  <p className="text-muted-foreground">No questions match your search. Try different keywords.</p>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* ===== CTA — Still Have Questions? ===== */}
        <section className="py-20 relative overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1563986768609-322da13575f2?auto=format&fit=crop&q=80&w=1920"
              alt=""
              className="w-full h-full object-cover opacity-20"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          </div>

          <div className="container mx-auto px-6 max-w-2xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="dimension-card p-12 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
              <div className="relative z-10">
                <MessageCircle className="text-accent mx-auto mb-6" size={40} />
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3 text-foreground">
                  Still Have Questions?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Can't find what you're looking for? Our team is ready to help.
                </p>
                <Link
                  to="/contact"
                  className="btn-dimension inline-flex items-center gap-2 px-8 py-4 text-sm"
                >
                  <span className="relative z-10 flex items-center gap-2">Contact Support <ArrowRight size={16} /></span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default FAQ;
