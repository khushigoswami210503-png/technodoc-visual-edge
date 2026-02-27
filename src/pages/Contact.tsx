import { useState } from "react";
import { Mail, Phone, MapPin, Send, ArrowRight, Clock, Globe, MessageCircle, Linkedin, Instagram, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import PageTransition from "@/components/effects/PageTransition";
import "@/styles/animated-button.css";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

/* ── Uiverse.io gagan-gv — Social Reveal Button (site-palette adapted) ── */
const SocialRevealButton = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="mt-5 flex justify-center">
      {/* Outer pill — white glow ring to match original white outer bg */}
      <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          height: "4em",
          width: "15em",
          border: "none",
          borderRadius: "40px",
          background: "hsl(205 100% 62% / 0.18)",
          outline: "2.5px solid hsl(205 100% 62% / 0.35)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Inner label span — collapses on hover */}
        <span
          style={{
            zIndex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "hsl(214 58% 32%)",
            height: "3em",
            width: hovered ? "0" : "11.5em",
            borderRadius: "25px",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: hovered ? "0px" : "3px",
            transition: "width 0.5s ease, letter-spacing 0.5s ease",
            whiteSpace: "nowrap",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          FOLLOW US
        </span>

        {/* Icon container — slides up & expands on hover */}
        <div
          style={{
            zIndex: hovered ? 2 : -1,
            width: hovered ? "100%" : "0",
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "2px",
            transform: hovered ? "translateY(0)" : "translateY(-50px)",
            transition: "width 0.4s ease, transform 0.4s ease",
            overflow: "hidden",
          }}
        >
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/technodoc-solutions"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "0 12px", display: "flex", alignItems: "center" }}
            title="LinkedIn"
          >
            <Linkedin size={24} color="#38bdf8" />
          </a>
          {/* Instagram */}
          <a
            href="https://www.instagram.com/technodoc_solutions/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "0 12px", display: "flex", alignItems: "center" }}
            title="Instagram"
          >
            <Instagram size={24} color="#38bdf8" />
          </a>
          {/* Google Business */}
          <a
            href="https://share.google/1XsXmdcXm0IKruzI2"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "0 12px", display: "flex", alignItems: "center" }}
            title="Google Business"
          >
            <Globe size={24} color="#38bdf8" />
          </a>
        </div>
      </button>
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", honeypot: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Check if form is valid
  const isFormValid = form.name.trim() !== "" && form.email.trim() !== "" && form.phone.trim() !== "" && form.message.trim() !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSending(true);
    setSubmitted(true);

    setTimeout(() => {
      setSending(false);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "", honeypot: "" });
      setSubmitted(false);
    }, 1500);
  };

  const contactInfo = [
    { icon: Mail, label: "Email Us", value: "support@technodoc.in", href: "mailto:support@technodoc.in", desc: "We reply within 24 hours" },
    { icon: Phone, label: "Call Us", value: "+91 98250 27360", href: "tel:+919825027360", desc: "Mon–Fri, 9:30 AM–6:30 PM IST" },
    { icon: MapPin, label: "Visit Us", value: "Platinum Plaza, Bodakdev", href: "https://share.google/1XsXmdcXm0IKruzI2", desc: "Ahmedabad, Gujarat 380054" },
    { icon: Clock, label: "Working Hours", value: "9:30 AM – 6:30 PM", href: "#", desc: "Monday to Friday (Sat–Sun Closed)" },
  ];

  return (
    <PageTransition colorAccent="hsl(340 80% 60%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-contact">

        {/* ===== SPLIT HERO — Map Visual + Text ===== */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden">
          {/* Background: global connectivity image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920"
              alt="Technodoc Solutions IT Support"
              className="w-full h-full object-cover opacity-60 mix-blend-multiply"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>

          {/* Pulsing connection dots */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[
              { top: '30%', left: '20%' },
              { top: '50%', left: '50%' },
              { top: '35%', left: '75%' },
              { top: '60%', left: '35%' },
              { top: '45%', left: '85%' },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-accent"
                style={pos}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4],
                  boxShadow: ['0 0 0px hsl(205 100% 62% / 0.3)', '0 0 20px hsl(205 100% 62% / 0.5)', '0 0 0px hsl(205 100% 62% / 0.3)'],
                }}
                transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>

          <div className="container mx-auto px-6 relative z-10 py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-8"
              >
                <MessageCircle className="text-accent" size={36} />
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[0.95]">
                Let's <span className="gradient-text-rose">Connect</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Ready to elevate your technology infrastructure? We're here to help you navigate the digital landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===== CONTACT INFO CARDS — Horizontal Strip ===== */}
        <section className="py-6 relative -mt-16 z-20">
          <div className="container mx-auto px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <div className="dimension-card p-6 group hover:border-accent/30 transition-all duration-500 text-center cursor-pointer" onClick={() => item.href && window.open(item.href, item.href.startsWith('http') ? '_blank' : '_self')}>
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 group-hover:shadow-[0_0_25px_hsl(205_100%_62%_/_0.15)] transition-all duration-500">
                      <item.icon className="text-accent" size={20} />
                    </div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-foreground font-semibold text-sm hover:text-accent transition-colors block mb-1">
                      {item.value}
                    </p>
                    <p className="text-xs text-muted-foreground/60">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FORM + MAP SECTION ===== */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-[1fr_400px] gap-10 max-w-5xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="dimension-card p-8 md:p-10">
                  <h2 className="text-2xl font-heading font-bold mb-2 text-foreground">Send us a message</h2>
                  <p className="text-muted-foreground text-sm mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div>
                      <label className={`text-sm font-medium mb-2 block transition-colors duration-300 ${focusedField === 'name' ? 'text-accent' : 'text-foreground'}`}>Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className="input-holographic"
                        placeholder="Your full name"
                      />
                      {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className={`text-sm font-medium mb-2 block transition-colors duration-300 ${focusedField === 'email' ? 'text-accent' : 'text-foreground'}`}>Email</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="input-holographic"
                          placeholder="you@company.com"
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className={`text-sm font-medium mb-2 block transition-colors duration-300 ${focusedField === 'phone' ? 'text-accent' : 'text-foreground'}`}>Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          className="input-holographic"
                          placeholder="+91 XXXXX XXXXX"
                        />
                        {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className={`text-sm font-medium mb-2 block transition-colors duration-300 ${focusedField === 'message' ? 'text-accent' : 'text-foreground'}`}>Message</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        rows={5}
                        className="input-holographic resize-none"
                        placeholder="Tell us about your project..."
                      />
                      {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
                      <motion.button
                        type="submit"
                        disabled={sending}
                        animate={{
                          y: submitted ? -20 : 0,
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className={`send-message-btn transition-all duration-300 ${
                          isFormValid
                            ? "ring-2 ring-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                            : "ring-2 ring-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                        }`}
                        style={{
                          opacity: submitted ? 0.9 : 1,
                        }}
                      >
                        <div className="button-item">
                          <div className="button-bg">
                            <div className="button-bg-layers">
                              <div
                                className="button-bg-layer button-bg-layer-1"
                                style={{
                                  backgroundColor: isFormValid ? "rgba(34, 197, 94, 0.6)" : "rgba(239, 68, 68, 0.6)",
                                }}
                              />
                              <div
                                className="button-bg-layer button-bg-layer-2"
                                style={{
                                  backgroundColor: isFormValid ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.4)",
                                }}
                              />
                              <div
                                className="button-bg-layer button-bg-layer-3"
                                style={{
                                  backgroundColor: isFormValid ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)",
                                }}
                              />
                            </div>
                          </div>
                          <span className="button-inner">
                            <span className="button-inner-static">
                              {sending ? "Sending..." : "Send Message"}
                            </span>
                            <span className="button-inner-hover">{isFormValid ? "Complete ✓" : "Fill all fields"}</span>
                          </span>
                        </div>
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>

              {/* Right Side — Map + Social + Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-6"
              >
                {/* Google Map Embed */}
                <div className="dimension-card p-1 overflow-hidden">
                  <div className="relative rounded-xl overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.0!2d72.5!3d23.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b!2sPlatinum+Plaza%2C+Bodakdev%2C+Ahmedabad%2C+Gujarat+380054!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                      width="100%"
                      height="220"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="TechnoDoc Solutions Location - Platinum Plaza, Bodakdev, Ahmedabad"
                      className="rounded-xl"
                    />
                    <a href="https://share.google/1XsXmdcXm0IKruzI2" target="_blank" rel="noopener noreferrer" className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/80 to-transparent p-4 cursor-pointer hover:from-background/90 transition-colors">
                      <p className="text-white font-semibold text-sm">📍 Platinum Plaza, Bodakdev</p>
                      <p className="text-white/60 text-xs">Ahmedabad, Gujarat 380054</p>
                    </a>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="dimension-card p-6">
                  <h3 className="text-foreground font-semibold text-sm mb-4">Connect With Us</h3>
                  <div className="flex flex-col gap-3">
                    <a
                      href="https://www.linkedin.com/company/technodoc-solutions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20 border border-border/10 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#0A66C2]/15 flex items-center justify-center group-hover:bg-[#0A66C2]/25 transition-colors">
                        <Linkedin size={18} className="text-[#0A66C2]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground text-sm font-medium group-hover:text-accent transition-colors">LinkedIn</p>
                        <p className="text-muted-foreground text-xs">@technodoc-solutions</p>
                      </div>
                      <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                    </a>
                    <a
                      href="https://www.instagram.com/technodoc_solutions/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20 border border-border/10 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#E4405F]/15 flex items-center justify-center group-hover:bg-[#E4405F]/25 transition-colors">
                        <Instagram size={18} className="text-[#E4405F]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground text-sm font-medium group-hover:text-accent transition-colors">Instagram</p>
                        <p className="text-muted-foreground text-xs">@technodoc_solutions</p>
                      </div>
                      <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                    </a>
                    <a
                      href="https://share.google/1XsXmdcXm0IKruzI2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20 border border-border/10 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#4285F4]/15 flex items-center justify-center group-hover:bg-[#4285F4]/25 transition-colors">
                        <Globe size={18} className="text-[#4285F4]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground text-sm font-medium group-hover:text-accent transition-colors">Google Business</p>
                        <p className="text-muted-foreground text-xs">⭐ 4.8 Rating · 17 Reviews</p>
                      </div>
                      <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                    </a>
                  </div>

                  {/* Uiverse.io gagan-gv icon-reveal button — React hover state */}
                  <SocialRevealButton />
                </div>

                {/* Quick response promise */}
                <div className="dimension-card p-6 bg-accent/5 border-accent/20">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Clock className="text-accent" size={20} />
                    </div>
                    <div>
                      <p className="text-foreground font-semibold text-sm">Quick Response</p>
                      <p className="text-muted-foreground text-xs mt-0.5">We respond to all inquiries within 24 hours</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;
