import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What industries does TechnoDoc Solutions serve?", a: "We specialize in serving logistics companies, design firms, finance firms, and travel agencies. Our solutions are flexible and can be adapted to any industry that requires robust IT infrastructure." },
  { q: "How does your network security service protect my business?", a: "We offer a multi-layered approach including firewall management, intrusion detection systems, real-time threat monitoring, vulnerability assessments, and employee security training to ensure comprehensive protection." },
  { q: "Can you help with cloud migration?", a: "Absolutely. We handle the entire migration process — from assessment and planning to execution and post-migration support. We ensure zero downtime and complete data integrity throughout the process." },
  { q: "What is the typical timeline for a software development project?", a: "Timelines vary based on project scope. A typical MVP takes 4-8 weeks, while full enterprise solutions can take 3-6 months. We provide detailed timelines during our initial consultation." },
  { q: "Do you offer 24/7 support?", a: "Yes, we provide round-the-clock support for all our enterprise clients. Our dedicated support team ensures that any issues are resolved promptly to minimize business disruption." },
  { q: "How do I get started with TechnoDoc?", a: "Simply reach out through our contact form or call us at +91 9081278602. We'll schedule a free consultation to understand your needs and propose the best solution for your business." },
  { q: "What makes TechnoDoc different from other IT companies?", a: "With 13+ years of experience, certified professionals, and a client-first approach, we deliver solutions that are not just technically sound but also aligned with your business objectives. Our 99% client satisfaction rate speaks for itself." },
  { q: "Do you work with international clients?", a: "Yes, we serve both national and international clients. Our team is equipped to handle projects across different time zones and compliance requirements." },
];

const FAQ = () => {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">FAQ</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h1>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="glass-panel p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-border/30">
                    <AccordionTrigger className="text-left font-heading font-medium text-foreground hover:text-accent hover:no-underline py-5 text-sm md:text-base">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
