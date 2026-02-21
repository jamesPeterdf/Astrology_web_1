import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const zodiacSigns = [
    { name: 'Aries', date: 'Mar 21 - Apr 19', icon: '♈', element: 'Fire' },
    { name: 'Taurus', date: 'Apr 20 - May 20', icon: '♉', element: 'Earth' },
    { name: 'Gemini', date: 'May 21 - Jun 20', icon: '♊', element: 'Air' },
    { name: 'Cancer', date: 'Jun 21 - Jul 22', icon: '♋', element: 'Water' },
    { name: 'Leo', date: 'Jul 23 - Aug 22', icon: '♌', element: 'Fire' },
    { name: 'Virgo', date: 'Aug 23 - Sep 22', icon: '♍', element: 'Earth' },
    { name: 'Libra', date: 'Sep 23 - Oct 22', icon: '♎', element: 'Air' },
    { name: 'Scorpio', date: 'Oct 23 - Nov 21', icon: '♏', element: 'Water' },
    { name: 'Sagittarius', date: 'Nov 22 - Dec 21', icon: '♐', element: 'Fire' },
    { name: 'Capricorn', date: 'Dec 22 - Jan 19', icon: '♑', element: 'Earth' },
    { name: 'Aquarius', date: 'Jan 20 - Feb 18', icon: '♒', element: 'Air' },
    { name: 'Pisces', date: 'Feb 19 - Mar 20', icon: '♓', element: 'Water' },
];

interface ZodiacSelectorProps {
    selectedSign: string | null;
    onSelect: (sign: string) => void;
}

const ZodiacSelector: React.FC<ZodiacSelectorProps> = ({ selectedSign, onSelect }) => {
    return (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {zodiacSigns.map((sign, index) => (
                <motion.button
                    key={sign.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(sign.name)}
                    className={clsx(
                        "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 group relative overflow-hidden",
                        selectedSign === sign.name
                            ? "bg-deep-purple/20 border-gold-accent shadow-[0_0_20px_rgba(255,215,0,0.1)]"
                            : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20"
                    )}
                >
                    <span className="text-4xl mb-2 group-hover:scale-110 transition-transform block filter drop-shadow-lg">
                        {sign.icon}
                    </span>
                    <span className={clsx(
                        "text-sm font-serif font-semibold",
                        selectedSign === sign.name ? "text-gold-accent" : "text-gray-300"
                    )}>
                        {sign.name}
                    </span>
                    <span className="text-xs text-gray-500 mt-1">{sign.date}</span>
                </motion.button>
            ))}
        </div>
    );
};

export default ZodiacSelector;
