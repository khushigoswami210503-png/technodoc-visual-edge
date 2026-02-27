import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface HolographicBorderProps {
    children: ReactNode;
    className?: string;
    glowColor?: string;
}

const HolographicBorder = ({ children, className = "", glowColor }: HolographicBorderProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), { stiffness: 150, damping: 20 });
    const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), { stiffness: 150, damping: 20 });

    const gradientX = useTransform(mouseX, [0, 1], [0, 100]);
    const gradientY = useTransform(mouseY, [0, 1], [0, 100]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <div className="perspective-1000">
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY }}
                className={`relative preserve-3d ${className}`}
            >
                {/* Animated border gradient */}
                <motion.div
                    className="absolute -inset-px rounded-[inherit] pointer-events-none"
                    style={{
                        background: glowColor
                            ? `linear-gradient(135deg, transparent, ${glowColor}, transparent)`
                            : `linear-gradient(135deg, hsl(205 100% 62% / 0.15), transparent, hsl(195 100% 50% / 0.1))`,
                        opacity: 0.6,
                    }}
                />
                {children}
            </motion.div>
        </div>
    );
};

export default HolographicBorder;
