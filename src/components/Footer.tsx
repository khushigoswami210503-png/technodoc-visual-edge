import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, Phone, MapPin, ArrowUpRight, Globe } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Services", path: "/services" },
      { name: "Careers", path: "/about" }, // Placeholder
      { name: "Contact", path: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "IT Consultancy", path: "/services/it-consultancy-support" },
      { name: "Cloud Solutions", path: "/services/data-storage-management" },
      { name: "Cyber Security", path: "/services/network-security" },
      { name: "Data Recovery", path: "/services/data-recovery" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Blog", path: "/blog" },
      { name: "Case Studies", path: "/testimonials" },
      { name: "FAQ", path: "/faq" },
      { name: "Privacy Policy", path: "/privacy-policy" }, // Updated path
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/technodoc-solutions", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/technodoc_solutions/", label: "Instagram" },
  { icon: Globe, href: "https://share.google/1XsXmdcXm0IKruzI2", label: "Google Business" },
];

const Footer = () => {
  return (
    <footer className="relative bg-background pt-20 pb-10 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 grid-pattern opacity-5" />

      {/* Glow effect at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[100px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <img
                src={`${import.meta.env.BASE_URL}technodoc_logo_final.jpg`}
                alt="TechnoDoc Solutions"
                className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col justify-center">
                <span className="font-heading font-black text-2xl tracking-tight leading-none text-foreground group-hover:text-white transition-colors duration-300">
                  TechnoDoc
                </span>
                <span className="text-sm uppercase tracking-[0.2em] text-accent font-medium leading-none mt-1.5 group-hover:tracking-[0.25em] transition-all duration-500">
                  Solutions
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
              Empowering businesses with cutting-edge IT infrastructure and strategic technology solutions since 2013. Located at <a href="https://share.google/1XsXmdcXm0IKruzI2" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Platinum Plaza</a>, Bodakdev, Ahmedabad.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-secondary/30 border border-white/5 flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_hsl(205_100%_62%_/_0.4)]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-heading font-bold text-foreground mb-6">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-muted-foreground hover:text-accent transition-colors text-sm flex items-center gap-1 group"
                    >
                      <ArrowUpRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} TechnoDoc Solutions. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
