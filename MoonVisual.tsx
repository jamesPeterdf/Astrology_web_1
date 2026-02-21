import React from 'react';
import { motion } from 'framer-motion';

interface MoonVisualProps {
    phase: number; // 0 to 1
}

const MoonVisual: React.FC<MoonVisualProps> = ({ phase }) => {
    // Create shadow offset based on phase
    // Phase 0 = New Moon (Dark)
    // Phase 0.5 = Full Moon (Bright)
    // Phase 1 = New Moon (Dark)

    // We can simulate this with a shadow overlay or using mask.
    // A simpler way for a "wow" effect is using a texture and a shadow div that moves.

    // Let's use a CSS trick for the phase shadow.
    // The 'phase' value is 0..1.
    // 0 -> New Moon
    // 0.25 -> First Quarter
    // 0.5 -> Full Moon
    // 0.75 -> Last Quarter

    // We'll overlay a shadow that moves across the moon.

    return (
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl animate-pulse" />

            {/* Base Moon (Full) */}
            <div className="absolute inset-0 rounded-full bg-gray-200 overflow-hidden shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.5)]">
                {/* Texture dots */}
                <div className="absolute top-[20%] left-[30%] w-12 h-12 bg-gray-300 rounded-full opacity-50" />
                <div className="absolute top-[60%] left-[70%] w-16 h-16 bg-gray-300 rounded-full opacity-40" />
                <div className="absolute top-[40%] left-[10%] w-8 h-8 bg-gray-300 rounded-full opacity-60" />

                {/* Shadow Overlay */}
                {/* This is a simplified visual representation */}
                <motion.div
                    className="absolute inset-0 bg-black mix-blend-multiply"
                    initial={{ x: '-100%' }}
                    animate={{
                        x: phase < 0.5
                            ? `${(phase * 200) - 100}%`
                            : `${((phase - 0.5) * 200)}%`
                    }}
                    style={{
                        borderRadius: '50%',
                        filter: 'blur(10px)',
                        opacity: phase === 0.5 ? 0 : 0.8
                    }}
                />

                {/* More accurate phase logic would require SVG masks, but this gives a "moving shadow" vibe */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: `radial-gradient(circle at ${50 + (phase - 0.5) * 100}% 50%, transparent 20%, rgba(0,0,0,0.8) 120%)`
                    }}
                />
            </div>

            {/* Orbiting particles */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-10 border border-white/5 rounded-full"
            />
        </div>
    );
};

export default MoonVisual;
