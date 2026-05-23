import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BinaryRainBackground from "@/components/BinaryRainBackground";
import ParticleCanvas from "@/components/ParticleCanvas";
import CustomCursorOptimized from "@/components/CustomCursorOptimized";
import PageTransition from "@/components/effects/PageTransition";

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | TechnoDoc Solutions";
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
          <h1 className="text-4xl md:text-5xl font-heading font-black mb-8 text-foreground">
            Privacy <span className="text-accent">Policy</span>
          </h1>
          
          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
              <p>
                Welcome to TechnoDoc Solutions. We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Information We Collect</h2>
              <p>
                We may collect personal information such as your name, email address, and phone number when you contact us through our website. We also collect non-personal data like IP addresses and browser types for analytical purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">How We Use Data</h2>
              <p>
                The information we collect is used to:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Provide and maintain our services</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Improve our website's performance and user experience</li>
                <li>Send you updates or promotional materials if you have opted in</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Data Protection</h2>
              <p>
                We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Third Party Services</h2>
              <p>
                We may employ third-party companies and individuals to facilitate our website or provide analytics. These third parties have access to your personal data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">User Rights</h2>
              <p>
                You have the right to access, update, or delete the personal information we have on you. If you wish to exercise these rights, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Contact Information</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="font-bold text-foreground">TechnoDoc Solutions</p>
                <p>Email: support@technodoc.in</p>
                <p>Phone: +91 98250 27360</p>
                <p>Address: Platinum Plaza, Bodakdev, Ahmedabad</p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  </PageTransition>
  );
};

export default PrivacyPolicy;
