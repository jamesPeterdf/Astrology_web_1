import React from 'react';
import { motion } from 'framer-motion';


const zodiacSigns = [
    { name: "Aries", date: "Mar 21 - Apr 19", symbol: "♈" },
    { name: "Taurus", date: "Apr 20 - May 20", symbol: "♉" },
    { name: "Gemini", date: "May 21 - Jun 20", symbol: "♊" },
    { name: "Cancer", date: "Jun 21 - Jul 22", symbol: "♋" },
    { name: "Leo", date: "Jul 23 - Aug 22", symbol: "♌" },
    { name: "Virgo", date: "Aug 23 - Sep 22", symbol: "♍" },
    { name: "Libra", date: "Sep 23 - Oct 22", symbol: "♎" },
    { name: "Scorpio", date: "Oct 23 - Nov 21", symbol: "♏" },
    { name: "Sagittarius", date: "Nov 22 - Dec 21", symbol: "♐" },
    { name: "Capricorn", date: "Dec 22 - Jan 19", symbol: "♑" },
    { name: "Aquarius", date: "Jan 20 - Feb 18", symbol: "♒" },
    { name: "Pisces", date: "Feb 19 - Mar 20", symbol: "♓" },
];

const ZodiacStrip: React.FC = () => {
    return (
        <div className="w-full py-10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-deep-purple/5 skew-y-3 transform origin-left" />

            <div className="flex overflow-x-hidden relative z-10">
                <motion.div
                    className="flex gap-8 whitespace-nowrap py-4 px-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                >
                    {[...zodiacSigns, ...zodiacSigns].map((sign, index) => (
                        <motion.div
                            key={`${sign.name}-${index}`}
                            whileHover={{ scale: 1.1, y: -5, color: "#ffd700" }}
                            className="glass-card px-8 py-4 rounded-full border border-white/5 hover:border-gold-accent/30 cursor-pointer flex items-center gap-3 transition-colors min-w-[200px]"
                        >
                            <span className="text-2xl">{sign.symbol}</span>
                            <div>
                                <p className="font-bold text-white">{sign.name}</p>
                                <p className="text-xs text-gray-400">{sign.date}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default ZodiacStrip;
