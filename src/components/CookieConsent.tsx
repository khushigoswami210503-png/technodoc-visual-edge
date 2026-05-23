import { useState, useEffect } from "react";
import { Check, X, Cookie } from "lucide-react";

const CookieConsent = () => {
  const [show, setShow] = useState(false);
  const [policyChecked, setPolicyChecked] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  useEffect(() => {
    // Initialize during DOM load exactly as specified
    const initPopup = () => {
      const consent = localStorage.getItem("cookieConsent");
      if (!consent) {
        setShow(true);
      }
    };

    if (document.readyState === "complete" || document.readyState === "interactive") {
      initPopup();
    } else {
      document.addEventListener("DOMContentLoaded", initPopup);
      window.addEventListener("load", initPopup);
    }

    // Immediate check as a fallback
    initPopup();

    return () => {
      document.removeEventListener("DOMContentLoaded", initPopup);
      window.removeEventListener("load", initPopup);
    };
  }, []);

  // Apply / remove body lock whenever show state changes
  useEffect(() => {
    if (show) {
      document.body.classList.add("cookie-lock");
    } else {
      document.body.classList.remove("cookie-lock");
    }
    return () => {
      document.body.classList.remove("cookie-lock");
    };
  }, [show]);

  const acceptCookies = () => {
    if (!policyChecked) return;
    localStorage.setItem("cookieConsent", "accepted");
    document.body.classList.remove("cookie-lock");
    setShow(false);
    window.dispatchEvent(new Event("cookieConsented"));
  };

  const declineCookies = () => {
    localStorage.setItem("cookieConsent", "declined");
    document.body.classList.remove("cookie-lock");
    setShow(false);
    window.dispatchEvent(new Event("cookieConsented"));
  };

  if (!show) return null;

  return (
    <>
      {/* Dim overlay — z-index one below popup */}
      <div
        className="cookie-overlay"
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          zIndex: 999998,
        }}
      />

      {/* Cookie popup — exactly centered, above overlay */}
      <div
        id="cookiePopup"
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 999999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "calc(100% - 2rem)",
          maxWidth: "440px",
        }}
      >
        <div className="dimension-card w-full p-6 border border-accent/30 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)] bg-background backdrop-blur-2xl rounded-2xl flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/50 flex items-center justify-center shrink-0">
              <Cookie size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-foreground">
                Cookie Preferences
              </h3>
              
              <label className="flex items-start gap-3 mt-3 cursor-pointer group cookie-consent-check">
                <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                  <input 
                    type="checkbox" 
                    id="policyCheck"
                    className="peer sr-only" 
                    checked={policyChecked}
                    onChange={(e) => setPolicyChecked(e.target.checked)}
                  />
                  <div className="w-5 h-5 border-2 border-accent/40 rounded flex items-center justify-center transition-all peer-checked:bg-accent peer-checked:border-accent group-hover:border-accent">
                    {policyChecked && <Check size={14} className="text-background" />}
                  </div>
                </div>
                <span className="text-sm text-muted-foreground leading-relaxed flex-1">
                  I have read and agree to the <a href="#" id="openPrivacy" onClick={(e) => { e.preventDefault(); setShowPrivacyModal(true); }} className="text-accent hover:underline">Privacy Policy</a> and <a href="#" id="openTerms" onClick={(e) => { e.preventDefault(); setShowTermsModal(true); }} className="text-accent hover:underline">Terms of Service</a>.
                </span>
              </label>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={declineCookies}
              id="declineCookies"
              className="flex-1 py-3 px-4 text-sm font-heading font-bold rounded-xl border-2 border-accent/40 text-muted-foreground hover:bg-accent/5 hover:border-accent/60 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
            >
              <X size={18} />
              Decline
            </button>
            <button
              onClick={acceptCookies}
              id="acceptCookies"
              disabled={!policyChecked}
              className={`flex-[1.5] py-3 px-4 text-sm font-heading font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                policyChecked 
                  ? "bg-gradient-to-r from-accent to-accent/80 text-background hover:shadow-[0_0_20px_rgba(0,170,255,0.4)] hover:scale-105" 
                  : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
              }`}
            >
              <Check size={18} />
              Accept
            </button>
          </div>
        </div>
      </div>

      {showPrivacyModal && (
        <div id="privacyModal" className="policy-modal">
          <div className="policy-box">
            <button className="policy-close" onClick={() => setShowPrivacyModal(false)}>&times;</button>
            <h2 className="text-2xl font-bold mb-4 font-heading">Privacy Policy</h2>
            <p className="mb-4 text-sm text-muted-foreground"><strong>Last Updated:</strong> March 2026</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Information We Collect</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">We may collect usage data, browser information, device data, and cookies used to improve website performance and analytics.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">How We Use Information</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Information may be used to enhance functionality, maintain security, and improve user experience.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Cookies</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Cookies are small data files stored on your device that help us understand how users interact with our website.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Data Security</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">We implement technical and organizational measures to protect user data.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Third-Party Services</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">We may use analytics tools or hosting providers that process data according to their policies.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">User Rights</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Users may request access, correction, or deletion of personal data where applicable.</p>
          </div>
        </div>
      )}

      {showTermsModal && (
        <div id="termsModal" className="policy-modal">
          <div className="policy-box">
            <button className="policy-close" onClick={() => setShowTermsModal(false)}>&times;</button>
            <h2 className="text-2xl font-bold mb-4 font-heading">Terms of Service</h2>
            <p className="mb-4 text-sm text-muted-foreground"><strong>Last Updated:</strong> March 2026</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Acceptance of Terms</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">By accessing this website you agree to comply with these terms.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Use of Website</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">The website must be used only for lawful purposes.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">User Responsibilities</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Users must not attempt to disrupt platform functionality or access restricted systems.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Intellectual Property</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">All website content including software, graphics and text is protected.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Limitation of Liability</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">The website is provided "as is" without warranties of any kind.</p>

            <h3 className="text-lg font-bold mb-2 font-heading">Service Availability</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Services may be modified or discontinued without notice.</p>
          </div>
        </div>
      )}

    </>
  );
};

export default CookieConsent;
