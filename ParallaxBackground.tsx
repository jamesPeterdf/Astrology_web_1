import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxElement = ({ children, speed, className }: { children: React.ReactNode, speed: number, className: string }) => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);

    return (
        <motion.div
            style={{ y }}
            className={`absolute pointer-events-none opacity-20 ${className}`}
        >
            {children}
        </motion.div>
    );
};

const ParallaxBackground: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <ParallaxElement speed={-2} className="top-[10%] left-[5%] text-gold-accent text-6xl">
                ♈
            </ParallaxElement>
            <ParallaxElement speed={3} className="top-[20%] right-[10%] text-deep-purple text-8xl opacity-10">
                ☾
            </ParallaxElement>
            <ParallaxElement speed={-1.5} className="top-[40%] left-[15%] text-indigo-500 text-4xl">
                ✧
            </ParallaxElement>
            <ParallaxElement speed={2} className="top-[60%] right-[20%] text-pink-500 text-5xl">
                ♌
            </ParallaxElement>
            <ParallaxElement speed={-4} className="top-[80%] left-[8%] text-gold-accent text-7xl opacity-10">
                ☀️
            </ParallaxElement>
        </div>
    );
};

export default ParallaxBackground;
