import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ZodiacSelector from '../components/features/ZodiacSelector';
import HoroscopeDisplay from '../components/features/HoroscopeDisplay';

const Horoscope: React.FC = () => {
    const [selectedSign, setSelectedSign] = useState<string | null>(null);

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
                    Daily <span className="text-gold-accent">Horoscope</span>
                </h1>
                <p className="text-mystic-lavender/60 max-w-2xl mx-auto font-light leading-relaxed">
                    Select your zodiac sign to reveal what the universe has planned for you today.
                    Ancient wisdom meets modern astrological insights.
                </p>
            </motion.div>

            <div className="space-y-12">
                <ZodiacSelector selectedSign={selectedSign} onSelect={setSelectedSign} />

                <AnimatePresence mode='wait'>
                    {selectedSign && (
                        <motion.div
                            key={selectedSign}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                        >
                            <HoroscopeDisplay sign={selectedSign} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Horoscope;
