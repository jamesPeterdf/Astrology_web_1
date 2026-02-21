import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import Logo from '../common/Logo';

interface PreloaderProps {
    onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
    const [exit, setExit] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Play audio on mount
        audioRef.current = new Audio('/intro.mp3');
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(e => console.log("Audio play failed (user interaction needed):", e));

        const timer = setTimeout(() => {
            setExit(true);
            setTimeout(onComplete, 1000); // Wait for exit animation
        }, 4000); // Extended duration for cinematic feel
        return () => {
            clearTimeout(timer);
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!exit && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-cosmic-navy overflow-hidden"
                    exit={{ opacity: 0, scale: 1.5, filter: 'blur(20px)' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Flash Effect on Exit */}
                    {exit && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-white z-50 pointer-events-none"
                            transition={{ duration: 0.2 }}
                        />
                    )}

                    {/* Background Nebula Effects - Deepened */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-deep-purple/40 via-cosmic-navy to-black animate-pulse-slow" />

                    {/* Stars Field */}
                    {[...Array(30)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-gold-accent"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                                scale: 0,
                                opacity: 0
                            }}
                            animate={{
                                scale: [0, 1.5, 0],
                                opacity: [0, 1, 0],
                                rotate: [0, 180]
                            }}
                            transition={{
                                duration: 2 + Math.random() * 3,
                                repeat: Infinity,
                                delay: Math.random() * 2
                            }}
                        >
                            <Star className="w-1 h-1 fill-current" />
                        </motion.div>
                    ))}

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Shockwave Rings */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0, borderWidth: "1px" }}
                            animate={{ scale: 3, opacity: 0, borderWidth: "0px" }}
                            transition={{ duration: 2, delay: 1, repeat: Infinity, repeatDelay: 1 }}
                            className="absolute w-32 h-32 border border-gold-accent rounded-full"
                        />
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 2.5, opacity: 0 }}
                            transition={{ duration: 2, delay: 1.4, repeat: Infinity, repeatDelay: 1 }}
                            className="absolute w-32 h-32 border border-deep-purple rounded-full"
                        />

                        {/* Central Logo */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, y: 20 }}
                            animate={{ scale: 1.5, opacity: 1, y: 0 }}
                            transition={{ duration: 1.5, type: "spring" }}
                            className="relative mb-8"
                        >
                            <Logo className="w-32 h-32" animated />
                        </motion.div>

                        {/* Text Reveal - Cinematic Tracking */}
                        <motion.h1
                            initial={{ opacity: 0, letterSpacing: '2em', filter: 'blur(10px)' }}
                            animate={{ opacity: 1, letterSpacing: '0.5em', filter: 'blur(0px)' }}
                            transition={{ delay: 1, duration: 2, ease: "easeOut" }}
                            className="text-4xl md:text-6xl font-serif font-bold text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white via-gold-accent to-white"
                        >
                            JOSIYAREY
                        </motion.h1>

                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 100, opacity: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                            className="h-0.5 bg-gradient-to-r from-transparent via-deep-purple to-transparent mt-6 mb-4"
                        />

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2.5 }}
                            className="text-deep-purple text-xs uppercase tracking-[0.5em] font-mono"
                        >
                            Awakening Destiny
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
