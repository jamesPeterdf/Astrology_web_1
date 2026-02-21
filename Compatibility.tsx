import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { zodiacSigns } from '../components/features/ZodiacSelector';

interface CompatibilityData {
    score: number;
    love: number;
    friendship: number;
    marriage: number;
    career: number;
    description: string;
}

const Compatibility: React.FC = () => {
    const [personA, setPersonA] = useState({ name: '', sign: '' });
    const [personB, setPersonB] = useState({ name: '', sign: '' });
    const [result, setResult] = useState<CompatibilityData | null>(null);
    const [calculating, setCalculating] = useState(false);

    const calculateCompatibility = () => {
        if (!personA.name || !personA.sign || !personB.name || !personB.sign) return;

        setCalculating(true);
        setResult(null);

        // Simulate calculation
        setTimeout(() => {
            // Mock logic based on signs (simplified)
            // Same element = high, compatible elements = med-high, others = varied
            const score = Math.floor(Math.random() * 40) + 60; // 60-100 random for demo

            setResult({
                score,
                love: Math.min(100, score + Math.floor(Math.random() * 10)),
                friendship: Math.min(100, score - Math.floor(Math.random() * 20)),
                marriage: Math.min(100, score + Math.floor(Math.random() * 10 - 5)),
                career: Math.min(100, score - Math.floor(Math.random() * 10)),
                description: `The cosmic connection between ${personA.name} (${personA.sign}) and ${personB.name} (${personB.sign}) is powerful. The stars indicate a strong bond with potential for growth.`
            });
            setCalculating(false);
        }, 2000);
    };

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
                    Cosmic <span className="text-pink-500">Affinity</span>
                </h1>
                <p className="text-mystic-lavender/60 max-w-2xl mx-auto font-light leading-relaxed">
                    Discover the celestial harmony between two souls. Check compatibility for love, friendship, and destiny.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Person A Input */}
                <div className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl relative group overflow-hidden transition-colors hover:border-purple-500/30">
                    <div className="absolute top-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl -translate-x-1/2 -translate-y-1/2" />
                    <h3 className="text-xl font-serif font-bold mb-4 text-purple-400 relative z-10">Person A</h3>
                    <div className="space-y-4 relative z-10">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Name</label>
                            <input
                                type="text"
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-purple-400 focus:outline-none focus:bg-white/5 transition-all"
                                value={personA.name}
                                onChange={(e) => setPersonA({ ...personA, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Zodiac Sign</label>
                            <select
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-purple-400 focus:outline-none [&>option]:bg-cosmic-navy appearance-none"
                                value={personA.sign}
                                onChange={(e) => setPersonA({ ...personA, sign: e.target.value })}
                            >
                                <option value="">Select Sign</option>
                                {zodiacSigns.map(s => <option key={s.name} value={s.name}>{s.icon} {s.name}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Person B Input */}
                <div className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl relative group overflow-hidden transition-colors hover:border-blue-500/30">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl translate-x-1/2 -translate-y-1/2" />
                    <h3 className="text-xl font-serif font-bold mb-4 text-blue-400 relative z-10">Person B</h3>
                    <div className="space-y-4 relative z-10">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Name</label>
                            <input
                                type="text"
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-blue-400 focus:outline-none focus:bg-white/5 transition-all"
                                value={personB.name}
                                onChange={(e) => setPersonB({ ...personB, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Zodiac Sign</label>
                            <select
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-blue-400 focus:outline-none [&>option]:bg-cosmic-navy appearance-none"
                                value={personB.sign}
                                onChange={(e) => setPersonB({ ...personB, sign: e.target.value })}
                            >
                                <option value="">Select Sign</option>
                                {zodiacSigns.map(s => <option key={s.name} value={s.name}>{s.icon} {s.name}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center mt-8">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-white font-bold text-lg shadow-lg shadow-pink-500/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={calculateCompatibility}
                    disabled={calculating || !personA.name || !personA.sign || !personB.name || !personB.sign}
                >
                    {calculating ? (
                        <>
                            <Sparkles className="w-5 h-5 animate-spin" />
                            Consulting Stars...
                        </>
                    ) : (
                        <>
                            <Heart className="w-5 h-5 fill-current" />
                            Check Compatibility
                        </>
                    )}
                </motion.button>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="max-w-4xl mx-auto mt-12 bg-void-dark/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 blur-[100px] rounded-full pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                            {/* Circular Score */}
                            <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
                                    <motion.circle
                                        cx="96" cy="96" r="88"
                                        stroke="url(#gradient)"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray={553}
                                        strokeDashoffset={553}
                                        animate={{ strokeDashoffset: 553 - (553 * result.score) / 100 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#ec4899" />
                                            <stop offset="100%" stopColor="#8b5cf6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-5xl font-bold text-white mb-1"
                                    >
                                        {result.score}%
                                    </motion.span>
                                    <span className="text-sm text-pink-300 uppercase tracking-widest">Match</span>
                                </div>
                            </div>

                            <div className="flex-1 space-y-6">
                                <div className="text-center md:text-left">
                                    <h3 className="text-2xl font-serif font-bold text-white mb-2">Cosmic verdict</h3>
                                    <p className="text-gray-300 leading-relaxed italic border-l-4 border-pink-500 pl-4">
                                        "{result.description}"
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-xl">
                                        <div className="flex justify-between mb-2 text-sm text-gray-400">
                                            <span>Love</span>
                                            <span className="text-pink-400 font-bold">{result.love}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${result.love}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-pink-500" />
                                        </div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl">
                                        <div className="flex justify-between mb-2 text-sm text-gray-400">
                                            <span>Friendship</span>
                                            <span className="text-purple-400 font-bold">{result.friendship}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${result.friendship}%` }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-purple-500" />
                                        </div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl">
                                        <div className="flex justify-between mb-2 text-sm text-gray-400">
                                            <span>Marriage</span>
                                            <span className="text-red-400 font-bold">{result.marriage}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${result.marriage}%` }} transition={{ duration: 1, delay: 0.7 }} className="h-full bg-red-500" />
                                        </div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl">
                                        <div className="flex justify-between mb-2 text-sm text-gray-400">
                                            <span>Career</span>
                                            <span className="text-blue-400 font-bold">{result.career}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${result.career}%` }} transition={{ duration: 1, delay: 0.8 }} className="h-full bg-blue-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Compatibility;
