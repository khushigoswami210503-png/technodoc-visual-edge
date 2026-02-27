import { Link } from "react-router-dom";
import { MoveLeft, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden font-mono">
      {/* Glitch Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-1 bg-white animate-scan" style={{ animation: 'scan 2s linear infinite' }} />
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 200}px`,
              height: `${Math.random() * 2}px`,
              opacity: Math.random(),
            }}
          />
        ))}
      </div>

      <div className="text-center relative z-10 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          <AlertTriangle className="mx-auto text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]" size={80} />

          <h1 className="text-9xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 tracking-tighter" style={{ textShadow: '4px 4px 0px rgba(255,0,0,0.5)' }}>
            404
          </h1>

          <div className="bg-red-500/10 border border-red-500/30 p-2 mb-8 inline-block rounded">
            <span className="text-red-400 text-sm uppercase tracking-[0.3em] font-bold animate-pulse">
              /// CRITICAL ERROR: SIGNAL LOST ///
            </span>
          </div>

          <p className="text-gray-400 mb-10 max-w-md mx-auto text-sm leading-relaxed">
            The requested data packet could not be located in the neural network. The pathway may be corrupted or the destination node is offline.
          </p>

          <Link
            to="/"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <MoveLeft size={16} /> REBOOT SYSTEM
            </span>
            <div className="absolute inset-0 bg-red-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
          </Link>
        </motion.div>
      </div>

      {/* Code rain effect (simplified) */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-xs overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          01010101010101 ERROR 404 NOT FOUND 010101010101
        </div>
      </div>
    </div>
  );
};

export default NotFound;
