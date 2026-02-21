import React from 'react';
import { motion } from 'framer-motion';

interface MoonProps {
    image?: string;
}

const Moon: React.FC<MoonProps> = ({ image }) => {
    return (
        <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full shadow-[0_0_100px_rgba(255,255,255,0.2)]">
            {/* Base Moon */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
                {image ? (
                    <img
                        src={image}
                        alt="Full Moon"
                        className="w-full h-full object-cover mix-blend-screen scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-400 relative">
                        {/* Craters - CSS generated textures */}
                        <div className="absolute top-[20%] left-[30%] w-16 h-16 bg-gray-400/30 rounded-full shadow-inner opacity-60" />
                        <div className="absolute top-[50%] left-[60%] w-24 h-24 bg-gray-500/20 rounded-full shadow-inner opacity-50" />
                        <div className="absolute bottom-[20%] right-[30%] w-12 h-12 bg-gray-400/40 rounded-full shadow-inner opacity-70" />

                        {/* Texture noise overlay (simulated) */}
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />

                        {/* Shadow for phases effect (Full Moon here) */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-transparent to-black/40" />
                    </div>
                )}
            </div>

            {/* Glow / Halo */}
            <motion.div
                animate={{ opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-4 rounded-full bg-white/10 blur-xl pointer-events-none"
            />
            <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-12 rounded-full bg-deep-purple/20 blur-2xl pointer-events-none"
            />
        </div>
    );
};

export default Moon;
