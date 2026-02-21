import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface GlitchTextProps {
    text: string;
    className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className }) => {
    return (
        <div className={clsx("relative inline-block group overflow-hidden", className)}>
            <span className="relative z-10 inline-block text-transparent bg-clip-text bg-gradient-to-r from-gold-accent via-white to-gold-accent bg-[length:200%_auto] transition-all duration-700 group-hover:bg-[position:100%_center]">
                {text}
            </span>
            <motion.span
                className="absolute top-0 left-0 -z-10 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"
                transition={{ duration: 0.8 }}
            />
        </div>
    );
};

export default GlitchText;
