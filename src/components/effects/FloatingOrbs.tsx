import { motion } from "framer-motion";

interface FloatingOrbsProps {
    count?: number;
    className?: string;
}

const FloatingOrbs = ({ count = 5, className = "" }: FloatingOrbsProps) => {
    const orbs = Array.from({ length: count }, (_, i) => ({
        id: i,
        size: 200 + Math.random() * 400,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 15 + Math.random() * 15,
        delay: Math.random() * 5,
        opacity: 0.03 + Math.random() * 0.05,
        hue: 195 + Math.random() * 30,
    }));

    return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    className="absolute rounded-full"
                    style={{
                        width: orb.size,
                        height: orb.size,
                        left: `${orb.x}%`,
                        top: `${orb.y}%`,
                        background: `radial-gradient(circle, hsla(${orb.hue}, 100%, 50%, ${orb.opacity}), transparent 70%)`,
                        filter: "blur(40px)",
                    }}
                    animate={{
                        x: [0, 50, -30, 20, 0],
                        y: [0, -40, 20, -60, 0],
                        scale: [1, 1.2, 0.9, 1.1, 1],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: orb.delay,
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingOrbs;
