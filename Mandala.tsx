import React from 'react';
import { motion } from 'framer-motion';

const Mandala: React.FC = () => {
    return (
        <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center opacity-80">
            {/* Core Circle */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-white/20 rounded-full"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border border-deep-purple/40 rounded-full"
            />

            {/* Hexagram-ish shapes */}
            <motion.div
                animate={{ rotate: 180 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-48 h-48 border border-gold-accent/20 rotate-45"
            />
            <motion.div
                animate={{ rotate: -180 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-48 h-48 border border-gold-accent/20 rotate-[15deg]" // Creating star effect
            />

            {/* Glowing center */}
            <div className="absolute w-4 h-4 bg-white rounded-full blur-md animate-pulse" />
            <div className="absolute w-1 h-1 bg-white rounded-full" />
        </div>
    );
};

export default Mandala;
