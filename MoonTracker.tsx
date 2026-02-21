import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, Star } from 'lucide-react';
import MoonVisual from '../components/features/MoonVisual';
import { useMoonPhase, type MoonData } from '../hooks/useMoonPhase';

const MoonTracker: React.FC = () => {
    const [date] = useState(new Date());
    const moonData: MoonData = useMoonPhase(date);
    const { age } = moonData;

    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        // Determine next major phase (New or Full)
        // If phase < 0.5, next is Full. If > 0.5, next is New.

        // Very rough countdown simulation
        const target = new Date();
        target.setDate(target.getDate() + (15 - age % 15));

        const interval = setInterval(() => {
            const now = new Date();
            const diff = target.getTime() - now.getTime();

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

            setTimeLeft(`${days}d ${hours}h ${minutes}m`);
        }, 60000); // update every minute

        setTimeLeft(`${Math.floor(15 - age % 15)}d warning`); // Initial rough set

        return () => clearInterval(interval);
    }, [age]);

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
                    Lunar <span className="text-gold-accent">Oracle</span>
                </h1>
                <p className="text-mystic-lavender/60 max-w-2xl mx-auto font-light leading-relaxed">
                    Track the moon's journey and align your energy with the cosmic tides.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center"
                >
                    <MoonVisual phase={moonData.phase} />
                </motion.div>

                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl border-l-4 border-l-deep-purple hover:border-deep-purple/30 transition-all duration-500 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-deep-purple/10 rounded-full blur-2xl" />
                        <h2 className="text-3xl font-serif font-bold text-white mb-2 relative z-10">{moonData.phaseName}</h2>
                        <p className="text-mystic-lavender/60 mb-6 relative z-10">Illumination: <span className="text-gold-accent font-bold">{moonData.illumination}%</span></p>

                        <div className="grid grid-cols-2 gap-4 relative z-10">
                            <div className="flex items-center gap-3 bg-black/20 p-3 rounded-lg border border-white/5">
                                <Calendar className="w-5 h-5 text-purple-400" />
                                <div>
                                    <p className="text-xs text-gray-400">Lunar Age</p>
                                    <p className="font-semibold text-white">{Math.round(moonData.age * 10) / 10} days</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 bg-black/20 p-3 rounded-lg border border-white/5">
                                <Clock className="w-5 h-5 text-blue-400" />
                                <div>
                                    <p className="text-xs text-gray-400">Next Major Phase</p>
                                    <p className="font-semibold text-sm text-white">{timeLeft}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-gold-accent/30 transition-all"
                    >
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                            <Star className="w-5 h-5 text-gold-accent" />
                            Today's Panchang
                        </h3>
                        <div className="space-y-3">
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Tithi</span>
                                <span className="font-medium text-white">Shukla Paksha Dashami</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Nakshatra</span>
                                <span className="font-medium text-white">Rohini</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Yoga</span>
                                <span className="font-medium text-white">Indra</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">Karana</span>
                                <span className="font-medium text-white">Taitila</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default MoonTracker;
