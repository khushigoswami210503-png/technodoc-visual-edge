import { motion } from "framer-motion";

const GrowingTogetherIllustration = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  const floatingVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="max-w-2xl mx-auto mb-16 px-4"
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background gradient */}
        <defs>
          <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(205 100% 62%)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="hsl(260 80% 60%)" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="accentGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(205 100% 62%)" />
            <stop offset="100%" stopColor="hsl(260 80% 60%)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main background circle */}
        <circle
          cx="200"
          cy="150"
          r="140"
          fill="url(#growthGradient)"
          opacity="0.3"
        />

        {/* Growing left bars */}
        <motion.g variants={itemVariants}>
          <rect
            x="60"
            y="220"
            width="25"
            height="40"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
          />
          <circle cx="72.5" cy="215" r="3.5" fill="hsl(205 100% 62%)" opacity="0.6" />
        </motion.g>

        <motion.g variants={itemVariants}>
          <rect
            x="100"
            y="185"
            width="25"
            height="75"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
            opacity="0.85"
          />
          <circle cx="112.5" cy="180" r="3.5" fill="hsl(260 80% 60%)" opacity="0.6" />
        </motion.g>

        <motion.g variants={itemVariants}>
          <rect
            x="140"
            y="145"
            width="25"
            height="115"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
          />
          <circle cx="152.5" cy="140" r="3.5" fill="hsl(205 100% 62%)" opacity="0.6" />
        </motion.g>

        <motion.g variants={itemVariants}>
          <rect
            x="180"
            y="100"
            width="25"
            height="160"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
            opacity="0.9"
          />
          <circle cx="192.5" cy="95" r="3.5" fill="hsl(260 80% 60%)" opacity="0.7" />
        </motion.g>

        {/* Center ascending element - tallest */}
        <motion.g variants={itemVariants} className="origin-bottom">
          <rect
            x="215"
            y="50"
            width="30"
            height="210"
            fill="url(#accentGradient)"
            rx="5"
            filter="url(#glow)"
          />
          <circle cx="230" cy="40" r="5" fill="hsl(205 100% 62%)" opacity="0.8" />
        </motion.g>

        {/* Right ascending bars */}
        <motion.g variants={itemVariants}>
          <rect
            x="260"
            y="100"
            width="25"
            height="160"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
            opacity="0.9"
          />
          <circle cx="272.5" cy="95" r="3.5" fill="hsl(260 80% 60%)" opacity="0.7" />
        </motion.g>

        <motion.g variants={itemVariants}>
          <rect
            x="300"
            y="145"
            width="25"
            height="115"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
          />
          <circle cx="312.5" cy="140" r="3.5" fill="hsl(205 100% 62%)" opacity="0.6" />
        </motion.g>

        <motion.g variants={itemVariants}>
          <rect
            x="340"
            y="185"
            width="25"
            height="75"
            fill="url(#accentGradient)"
            rx="4"
            filter="url(#glow)"
            opacity="0.85"
          />
          <circle cx="352.5" cy="180" r="3.5" fill="hsl(260 80% 60%)" opacity="0.6" />
        </motion.g>

        {/* Connecting lines between bars - showing unity */}
        <motion.g variants={floatingVariants} opacity="0.4" strokeLinecap="round">
          <path
            d="M 72.5 215 Q 150 150 230 40"
            stroke="hsl(205 100% 62%)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="5,5"
          />
          <path
            d="M 230 40 Q 300 130 352.5 180"
            stroke="hsl(260 80% 60%)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="5,5"
          />
        </motion.g>

        {/* Floating accent circles around the center - teamwork theme */}
        <motion.circle
          cx="230"
          cy="150"
          r="8"
          fill="none"
          stroke="hsl(205 100% 62%)"
          strokeWidth="1.5"
          opacity="0.4"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.circle
          cx="145"
          cy="120"
          r="6"
          fill="hsl(260 80% 60%)"
          opacity="0.3"
          animate={{ y: [0, -8, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        />

        <motion.circle
          cx="315"
          cy="120"
          r="6"
          fill="hsl(205 100% 62%)"
          opacity="0.3"
          animate={{ y: [0, -8, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.7 }}
        />

        {/* Top accent element - representing future/growth */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <path
            d="M 230 30 L 235 15 L 230 20 L 225 15 Z"
            fill="hsl(205 100% 62%)"
            opacity="0.8"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
};

export default GrowingTogetherIllustration;
