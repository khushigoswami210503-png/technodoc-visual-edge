import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
}

const GlassCard = ({ children, className = "", tilt = true, glow = false }: GlassCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 100, damping: 30 });

  let throttleTimeout: NodeJS.Timeout | null = null;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!tilt || !ref.current) return;

    // Throttle to improve performance
    if (throttleTimeout) return;

    throttleTimeout = setTimeout(() => {
      throttleTimeout = null;
    }, 16); // ~60fps max

    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tilt ? { rotateX, rotateY } : undefined}
        className={`glass-panel-hover preserve-3d ${glow ? 'animate-pulse-glow' : ''} ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default GlassCard;
