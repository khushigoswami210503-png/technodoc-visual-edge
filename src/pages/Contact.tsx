import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", honeypot: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot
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

    // Simulate sending (no backend connected)
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "", honeypot: "" });
    }, 1500);
  };

  const inputClass = "w-full bg-muted/30 border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 transition-all";

  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Get in Touch</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
                Contact <span className="gradient-text">Us</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Ready to elevate your technology infrastructure? Let's talk.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-[1fr_400px] gap-8 max-w-5xl mx-auto">
            <ScrollReveal direction="left">
              <GlassCard className="p-8 md:p-10">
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
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                        placeholder="+91 XXXXX XXXXX"
                      />
                      {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className={inputClass + " resize-none"}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold magnetic-btn hover:shadow-[0_0_30px_hsl(200_100%_60%_/_0.3)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {sending ? "Sending..." : <>Send Message <Send size={18} /></>}
                  </button>
                </form>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex flex-col gap-6">
                {[
                  { icon: Mail, label: "Email", value: "dhwanii.panchal@technodoc.in", href: "mailto:dhwanii.panchal@technodoc.in" },
                  { icon: Phone, label: "Phone", value: "+91 9081278602", href: "tel:+919081278602" },
                  { icon: MapPin, label: "Location", value: "India — National & International", href: undefined },
                ].map((item) => (
                  <GlassCard key={item.label} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                        <item.icon className="text-accent" size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-foreground font-medium text-sm hover:text-accent transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-foreground font-medium text-sm">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                ))}

                {/* Map placeholder */}
                <GlassCard className="p-1 overflow-hidden">
                  <div className="w-full h-48 rounded-xl bg-muted/20 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="text-accent mx-auto mb-2" size={32} />
                      <p className="text-muted-foreground text-sm">Map — technodoc.in</p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
