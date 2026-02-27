import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
    children: ReactNode;
    /** Each page gets a unique color accent for its transition */
    colorAccent?: string;
}

const pageVariants = {
    initial: {
        opacity: 0,
        y: 30,
        scale: 0.98,
        filter: "blur(10px) brightness(0.8)",
    },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px) brightness(1)",
    },
    exit: {
        opacity: 0,
        y: -20,
        scale: 1.02,
        filter: "blur(6px) brightness(1.2)",
    },
};

const overlayEase: [number, number, number, number] = [0.85, 0, 0.15, 1];
const contentEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const overlayVariants = {
    initial: { scaleY: 1 },
    animate: { scaleY: 0, transition: { duration: 0.6, ease: overlayEase } },
    exit: { scaleY: 1, transition: { duration: 0.4, ease: overlayEase } },
};

const PageTransition = ({ children, colorAccent = "hsl(205 100% 62%)" }: PageTransitionProps) => {
    return (
        <>
            {/* Color sweep overlay — wipes in/out on page change */}
            <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={overlayVariants}
                className="fixed inset-0 z-[100] pointer-events-none origin-top"
                style={{
                    background: `linear-gradient(135deg, hsl(222 47% 5%), ${colorAccent})`,
                }}
            />

            {/* Page content with blur/fade */}
            <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={{
                    duration: 0.7,
                    ease: contentEase,
                    delay: 0.15,
                }}
            >
                {children}
            </motion.div>
        </>
    );
};

export default PageTransition;
