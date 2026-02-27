import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("technodoc-cookie-consent");
    if (!consent) {
      setTimeout(() => setShow(true), 1500);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("technodoc-cookie-consent", "accepted");
    setShow(false);
  };

  const declineCookies = () => {
    localStorage.setItem("technodoc-cookie-consent", "declined");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-50">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="dimension-card p-4 border-accent/20 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] bg-background/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground mb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Cookies & Privacy
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We use cookies to enhance your experience and analyze traffic.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={declineCookies}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-border/50 text-muted-foreground hover:bg-accent/5 hover:border-accent/30 transition-all duration-300 flex items-center justify-center gap-1.5"
                >
                  <X size={12} />
                  Decline
                </button>
                <button
                  onClick={acceptCookies}
                  className="flex-1 btn-dimension px-3 py-1.5 text-xs flex items-center justify-center gap-1.5"
                >
                  <Check size={12} />
                  Accept
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
