import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface LogoProps {
    className?: string;
    animated?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10", animated = false }) => {
    const pathVariants: Variants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                duration: 2,
                ease: "easeInOut",
                repeat: animated ? Infinity : 0,
                repeatType: "reverse",
                repeatDelay: 1
            }
        }
    };

    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Crescent Moon */}
                <motion.path
                    d="M50 10 C 25 10, 10 35, 10 60 C 10 85, 30 100, 50 90 C 35 95, 25 80, 25 60 C 25 35, 40 20, 50 10 Z"
                    stroke="url(#moon-gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="drop-shadow-lg"
                    variants={pathVariants}
                    initial="hidden"
                    animate="visible"
                />

                {/* Central Star/Sun */}
                <motion.path
                    d="M65 35 L 75 35 L 70 25 L 65 35 M70 45 L 70 25 M60 35 L 80 35"
                    stroke="#ffd700"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: 1, opacity: 1, rotate: 180 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                />

                {/* Mystical Orbit */}
                <motion.circle
                    cx="60"
                    cy="60"
                    r="15"
                    stroke="url(#orbit-gradient)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ rotate: 0, opacity: 0 }}
                    animate={{ rotate: 360, opacity: 0.6 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />

                <defs>
                    <linearGradient id="moon-gradient" x1="10" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#7c3aed" />
                        <stop offset="1" stopColor="#3b82f6" />
                    </linearGradient>
                    <linearGradient id="orbit-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#ffd700" />
                        <stop offset="1" stopColor="#ff6b6b" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
};

export default Logo;
