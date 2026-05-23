import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Blog", path: "/blog" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
  { name: "FAQ", path: "/faq" },
];

// Neon glow nav button — Uiverse.io by zjssun, adapted for TechnoDoc
const BlobNavLink = ({
  to,
  children,
  isActive,
}: {
  to: string;
  children: React.ReactNode;
  isActive: boolean;
}) => {
  const [blobs, setBlobs] = useState<{ id: number }[]>([]);
  const idRef = useRef(0);

  const handleClick = useCallback(() => {
    const id = idRef.current++;
    setBlobs((prev) => [...prev, { id }]);
    setTimeout(() => {
      setBlobs((prev) => prev.filter((b) => b.id !== id));
    }, 1600);
  }, []);

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={[
        "relative inline-block font-medium transition-all duration-300 group nav-pill-btn",
        isActive ? "is-active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Click ripple blobs */}
      {blobs.map((blob) => (
        <span key={blob.id} className="nav-blob" aria-hidden="true" />
      ))}

      {/* Text label */}
      <span className="relative z-10">{children}</span>
    </Link>
  );
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? "glass-panel bg-background/80 border-border/40 backdrop-blur-xl py-3 shadow-[0_4px_30px_hsl(0_0_0_/_0.1)]" : "bg-transparent border-transparent py-6"}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group">
            {/* eagle square logo on left */}
            <img
              src={`${import.meta.env.BASE_URL}OnlySquareLogo.png`}
              alt="TechnoDoc Solutions eagle logo"
              className="h-10 sm:h-14 w-auto flex-shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
            />

            {/* text section: horizontal group with company name and tagline stacked vertically */}
            <div className="flex flex-col justify-center leading-tight">
              {/* textual logo image */}
              <img
                src={`${import.meta.env.BASE_URL}OnlyText.png`}
                alt="TechnoDoc Solutions"
                className="h-4 sm:h-6 w-auto object-contain"
              />
              <span className="text-xs text-foreground mt-1">
                A doctor for your technology
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <BlobNavLink key={item.name} to={item.path} isActive={isActive}>
                  {item.name}
                </BlobNavLink>
              );
            })}
            <Link
              to="/contact"
              className="nav-pill-btn group ml-2"
            >
              <span className="relative z-20">Get Support</span>
              <ChevronRight size={14} className="relative z-20 ml-1" />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-full bg-secondary/20 border border-white/5 text-foreground"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-3xl flex flex-col justify-center items-center"
          >
            <div className="absolute inset-0 grid-pattern opacity-10" />
            <nav className="flex flex-col items-center gap-6 relative z-10">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`text-3xl font-heading font-bold ${location.pathname === item.path ? "text-accent" : "text-foreground"}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Link
                  to="/contact"
                  className="btn-dimension px-8 py-4 text-lg flex items-center gap-2"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="relative z-10">Start Project</span>
                  <ArrowRight size={20} className="relative z-10" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

import { ArrowRight } from "lucide-react";
