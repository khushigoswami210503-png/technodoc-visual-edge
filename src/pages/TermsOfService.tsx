import { useEffect } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const TermsOfService = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | TechnoDoc Solutions";
  }, []);

  return (
    <PageTransition colorAccent="hsl(205 100% 62%)">
      <div className="relative bg-background text-foreground overflow-x-hidden min-h-screen">
        <main className="container mx-auto px-6 pt-32 pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-2xl border border-white/5"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-black mb-4 text-foreground">
              Terms &amp; <span className="text-accent">Conditions</span>
            </h1>
            <p className="text-sm text-muted-foreground mb-10">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              {/* Preamble */}
              <section className="p-5 bg-white/5 rounded-xl border border-white/10">
                <p>
                  These Terms and Conditions ("Terms") constitute a binding agreement between{" "}
                  <span className="font-semibold text-foreground">TechnoDoc Solutions</span>{" "}
                  ("we," "us," or "our") and you ("you" or "your"), governing your use of our
                  website and/or purchase of goods/services from us (collectively, "Services").
                </p>
                <p className="mt-3">
                  By using our website and/or making a purchase from us, you expressly agree to
                  the following Terms.
                </p>
              </section>

              {/* Section 1 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Use of Services</h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    You shall not use our website and/or Services for any purpose that is
                    unlawful, illegal or prohibited under Indian laws, or any other local laws
                    that might apply to you.
                  </li>
                  <li>
                    It is your responsibility to ensure that any goods, services, or information
                    available through our website meet your specific requirements.
                  </li>
                </ul>
              </section>

              {/* Section 2 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Orders &amp; Availability</h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    You agree to provide accurate and complete information for order fulfilment
                    and service delivery. We shall not be liable for issues resulting from
                    incorrect or incomplete information you provide to us.
                  </li>
                  <li>All purchases/orders are subject to availability.</li>
                  <li>
                    We reserve the right to cancel orders at our discretion, including but not
                    limited to cases of non-availability of goods you wish to purchase from us
                    or if the order is suspected of fraud.
                  </li>
                </ul>
              </section>

              {/* Section 3 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Payments</h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    Payments must be made in full at the time of purchase unless otherwise
                    agreed upon by us.
                  </li>
                  <li>
                    You must ensure that the payment details provided are valid and belong to
                    you.
                  </li>
                </ul>
              </section>

              {/* Section 4 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Liability</h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    We shall not be liable for any loss or damage arising from the use of our
                    Services, whether direct, indirect, or consequential.
                  </li>
                  <li>
                    We shall not be liable for any loss or damage arising directly or indirectly
                    from the decline of authorization for any transaction due to the Cardholder
                    exceeding the preset limit mutually agreed upon with our acquiring bank.
                  </li>
                </ul>
              </section>

              {/* Section 5 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  5. Governing Law &amp; Disputes
                </h2>
                <p>
                  Any dispute arising out of the use of our website, purchase from us, or any
                  engagement with us shall be subject to the laws of India.
                </p>
              </section>

              {/* Section 6 */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Information</h2>
                <p>
                  If you have any questions regarding these Terms, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="font-bold text-foreground">TechnoDoc Solutions</p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:accounts@technodoc.in"
                      className="text-accent hover:underline"
                    >
                      accounts@technodoc.in
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a href="tel:+919825027360" className="text-accent hover:underline">
                      +91 98250 27360
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        </main>
      </div>
    </PageTransition>
  );
};

export default TermsOfService;
