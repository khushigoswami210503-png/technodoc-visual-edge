import { useEffect } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const policyItems = [
  {
    title: "Cancellation Terms",
    icon: "🚫",
    text: "TechnoDoc Solutions does not accept cancellation requests under any circumstances. Please review your order before making payments.",
  },
  {
    title: "Replacement Terms",
    icon: "🔄",
    text: "TechnoDoc Solutions does not accept any replacement requests under any circumstances. Please review your order before making payments.",
  },
  {
    title: "Refund Terms",
    icon: "💳",
    text: "TechnoDoc Solutions does not accept any refund requests under any circumstances. Please review your order before making payments.",
  },
];

const RefundPolicy = () => {
  useEffect(() => {
    document.title = "Refund & Cancellation Policy | TechnoDoc Solutions";
  }, []);

  return (
    <PageTransition colorAccent="hsl(205 100% 62%)">
      <div className="relative bg-background text-foreground overflow-x-hidden min-h-screen">
        <main className="container mx-auto px-6 pt-32 pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {/* Page Header */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-black mb-4 text-foreground">
                Refund &amp; <span className="text-accent">Cancellation Policy</span>
              </h1>
              <p className="text-sm text-muted-foreground">
                Last updated:{" "}
                {new Date().toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                This policy applies to all purchases made through TechnoDoc Solutions, including
                services related to <strong className="text-foreground">TDS Website</strong>,{" "}
                <strong className="text-foreground">WebMyDrive (WMD)</strong>, and{" "}
                <strong className="text-foreground">LetsdoitSmartly</strong>.
              </p>
            </div>

            {/* Policy Cards */}
            <div className="grid gap-6 mb-10">
              {policyItems.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 flex gap-5 items-start"
                >
                  <span className="text-3xl mt-1 select-none">{item.icon}</span>
                  <div>
                    <h2 className="text-xl font-bold text-foreground mb-2">{item.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Important Notice */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="glass-card p-6 md:p-8 rounded-2xl border border-accent/20 bg-accent/5 mb-10"
            >
              <h2 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                <span>⚠️</span> Important Notice
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                All sales are final. We strongly encourage you to carefully review product/service
                descriptions, specifications, and pricing before completing your purchase. Once a
                payment is made, it is non-refundable, non-replaceable, and non-cancellable under
                any circumstances.
              </p>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="glass-card p-6 md:p-8 rounded-2xl border border-white/5"
            >
              <h2 className="text-xl font-bold text-foreground mb-3">Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                For any cancellation, refund, or return requests, please contact us at:
              </p>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 space-y-1">
                <p className="font-bold text-foreground">TechnoDoc Solutions</p>
                <p className="text-muted-foreground">
                  Email:{" "}
                  <a
                    href="mailto:accounts@technodoc.in"
                    className="text-accent hover:underline"
                  >
                    accounts@technodoc.in
                  </a>
                </p>
                <p className="text-muted-foreground">
                  Phone:{" "}
                  <a href="tel:+919825027360" className="text-accent hover:underline">
                    +91 98250 27360
                  </a>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </PageTransition>
  );
};

export default RefundPolicy;
