import { ReactNode, useState, useEffect } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";

interface MouseParallaxProps {
    children: ReactNode;
    strength?: number;
    className?: string;
}

const MouseParallax = ({ children, strength = 0.05, className = "" }: MouseParallaxProps) => {
    const [isMobile, setIsMobile] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isMobile) return;
            x.set(e.clientX - window.innerWidth / 2);
            y.set(e.clientY - window.innerHeight / 2);
        };

        const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
        checkMobile();

        window.addEventListener("resize", checkMobile);
        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [isMobile, x, y]);

    const xSpring = useSpring(x, { stiffness: 50, damping: 20 });
    const ySpring = useSpring(y, { stiffness: 50, damping: 20 });

    const xTransform = useTransform(xSpring, (val) => val * strength);
    const yTransform = useTransform(ySpring, (val) => val * strength);

    if (isMobile) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            style={{ x: xTransform, y: yTransform }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default MouseParallax;
