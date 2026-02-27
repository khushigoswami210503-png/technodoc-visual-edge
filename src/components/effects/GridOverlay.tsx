import { motion } from "framer-motion";

const GridOverlay = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Animated grid */}
            <div className="absolute inset-0 grid-pattern opacity-40" />

            {/* Horizontal scan line */}
            <motion.div
                className="absolute left-0 right-0 h-px"
                style={{
                    background: "linear-gradient(90deg, transparent, hsl(205 100% 62% / 0.4), transparent)",
                }}
                animate={{ top: ["-5%", "105%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />

            {/* Vertical scan line */}
            <motion.div
                className="absolute top-0 bottom-0 w-px"
                style={{
                    background: "linear-gradient(180deg, transparent, hsl(205 100% 62% / 0.2), transparent)",
                }}
                animate={{ left: ["-5%", "105%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
            />

            {/* Corner brackets */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-accent/20" />
            <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-accent/20" />
            <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-accent/20" />
            <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-accent/20" />
        </div>
    );
};

export default GridOverlay;
