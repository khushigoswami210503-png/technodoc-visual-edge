import { useRef, useState, useEffect, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface HardwareCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  delay?: number;
}

const HardwareCard = ({ title, description, icon: Icon, className = "", delay = 0 }: HardwareCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  // Optimization: Disable tilt on mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Update dimensions on resize
  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.offsetWidth);
      setHeight(ref.current.offsetHeight);
    }
  }, []);


  // Mouse position for 3D tilt - STRICT: Small angles only
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Reduced angles for "Cinematic" feel without heavy motion sickness
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 400, damping: 30 });

  // Parallax for inner elements
  const contentX = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), { stiffness: 400, damping: 30 });
  const contentY = useSpring(useTransform(y, [-0.5, 0.5], [-3, 3]), { stiffness: 400, damping: 30 });

  const handleMouseMove = (e: MouseEvent) => {
    if (isMobile || !ref.current) return;

    // Use requestAnimationFrame is implicitly handled by Framer Motion's useMotionValue + useSpring,
    // but we ensure we are just setting values here which is performant.
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate normalized position (-0.5 to 0.5)
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      className={`perspective-1000 ${className}`}
    >
      <motion.div
        ref={ref}
        whileHover={!isMobile ? { scale: 1.02 } : undefined}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform" // Strict rule 
        }}
        className="relative h-full w-full rounded-2xl bg-card/90 border border-white/5 overflow-hidden group transition-all duration-500"
      >
        {/* === INSIDE LAYER (Motherboard / Hardware) === */}
        <div
          className={`absolute inset-0 bg-[#050a14] transition-opacity duration-700 ease-out ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          style={{ willChange: "opacity" }}
        >
          {/* Circuit Grid Background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />

          {/* Animated Circuit Overlay (SVG) - Enhanced for "Apple Hardware" aesthetic */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            {/* Motherboard Traces - more complex but clean lines */}
            <g style={{ opacity: isHovered ? 0.4 : 0, transition: "opacity 1s ease" }}>
              {/* Top Right Traces */}
              <path d="M 50 0 L 50 20 L 80 50 L 200 50" fill="none" stroke="#194995" strokeWidth="1" />
              <path d="M 60 0 L 60 15 L 90 45 L 200 45" fill="none" stroke="#194995" strokeWidth="1" />

              {/* Bottom Left Traces */}
              <path d="M 0 80 L 30 80 L 60 110 L 60 200" fill="none" stroke="#194995" strokeWidth="1" />
              <path d="M 0 90 L 25 90 L 50 115 L 50 200" fill="none" stroke="#194995" strokeWidth="1" />

              {/* Chip Outline */}
              <rect x="30%" y="30%" width="40%" height="40%" rx="4" fill="none" stroke="#194995" strokeWidth="0.5" strokeDasharray="4 2" />
              <rect x="35%" y="35%" width="30%" height="30%" rx="2" fill="rgba(25, 73, 149, 0.1)" stroke="none" />
            </g>

            {/* Glowing moving electron - Subtle */}
            {isHovered && !isMobile && (
              <>
                <circle r="1.5" fill="#60a5fa" filter="url(#glow)">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 50 0 L 50 20 L 80 50 L 200 50" />
                </circle>
                <circle r="1.5" fill="#60a5fa" filter="url(#glow)">
                  <animateMotion dur="4s" repeatCount="indefinite" path="M 0 80 L 30 80 L 60 110 L 60 200" />
                </circle>
              </>
            )}

            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>

          {/* Soft Blue Glow at bottom */}
          <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-[#194995]/10 to-transparent blur-2xl" />
        </div>

        {/* === TOP LAYER (Content) === */}
        <motion.div
          style={{
            x: isMobile ? 0 : contentX,
            y: isMobile ? 0 : contentY,
            transformStyle: "preserve-3d",
            willChange: "transform"
          }}
          className="relative z-10 p-8 h-full flex flex-col items-start"
        >
          {/* Icon Container with Morphing Effect */}
          <div className={`
            relative w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500
            ${isHovered ? 'bg-[#194995]/10 shadow-[0_0_15px_rgba(25,73,149,0.2)]' : 'bg-primary/10'}
          `}>
            {/* Tech Corners (Wireframe reveal) */}
            <div className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 rounded-tl-lg transition-all duration-500 ${isHovered ? 'border-accent opacity-100' : 'border-transparent opacity-0'}`} />
            <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 rounded-tr-lg transition-all duration-500 ${isHovered ? 'border-accent opacity-100' : 'border-transparent opacity-0'}`} />
            <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 rounded-bl-lg transition-all duration-500 ${isHovered ? 'border-accent opacity-100' : 'border-transparent opacity-0'}`} />
            <div className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 rounded-br-lg transition-all duration-500 ${isHovered ? 'border-accent opacity-100' : 'border-transparent opacity-0'}`} />

            <Icon
              size={32}
              strokeWidth={isHovered ? 1 : 2}
              fill={isHovered ? "transparent" : "rgba(25, 73, 149, 0.2)"}
              className={`
                transition-all duration-500 
                ${isHovered ? 'text-accent scale-110' : 'text-primary'}
              `}
            />
          </div>

          <h3 className={`
            font-heading font-semibold text-xl mb-3 transition-colors duration-300
            ${isHovered ? 'text-white' : 'text-foreground'}
          `}>
            {title}
          </h3>

          <p className={`
            text-sm leading-relaxed transition-all duration-500
            ${isHovered ? 'text-gray-400' : 'text-muted-foreground'}
          `}>
            {description}
          </p>
        </motion.div>

        {/* Scanline Overlay - STRICT: Subtle and performant */}
        {isHovered && !isMobile && (
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-transparent via-[#194995]/5 to-transparent h-[4px] w-full animate-scanline opacity-30" />
        )}

        {/* Border Glow */}
        <div className={`absolute inset-0 border rounded-2xl transition-all duration-500 pointer-events-none
          ${isHovered ? 'border-accent/30 shadow-[inset_0_0_30px_rgba(25,73,149,0.1)]' : 'border-white/5'}
        `} />

      </motion.div>
    </div>
  );
};

export default HardwareCard;
