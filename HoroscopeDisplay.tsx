import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Share2, RefreshCw, Heart, Briefcase, Zap } from 'lucide-react';

interface HoroscopeData {
    description: string;
    luckyNumber: string;
    luckyColor: string;
    mood: string;
    compatibility: string;
}

interface HoroscopeDisplayProps {
    sign: string;
}

const HoroscopeDisplay: React.FC<HoroscopeDisplayProps> = ({ sign }) => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<HoroscopeData | null>(null);

    useEffect(() => {
        // Simulate API call
        setLoading(true);
        const timer = setTimeout(() => {
            // Mock data generation based on sign
            setData({
                description: `Today aligns perfectly for ${sign}. The cosmic energy suggests a breakthrough in personal matters. Trust your intuition and take a bold step forward.`,
                luckyNumber: Math.floor(Math.random() * 99).toString(),
                luckyColor: ['Deep Purple', 'Gold', 'Royal Blue', 'Emerald'][Math.floor(Math.random() * 4)],
                mood: ['Energetic', 'Calm', 'Creative', 'Mysterious'][Math.floor(Math.random() * 4)],
                compatibility: ['Aries', 'Leo', 'Gemini', 'Libra'][Math.floor(Math.random() * 4)],
            });
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [sign]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-12 glass-card rounded-2xl min-h-[400px]">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 border-4 border-gold-accent border-t-transparent rounded-full mb-4"
                />
                <p className="text-gray-400 animate-pulse">Consulting the stars...</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-void-dark/40 backdrop-blur-md rounded-2xl p-6 md:p-8 w-full max-w-3xl mx-auto border border-white/5 hover:border-deep-purple/30 transition-all duration-500 relative overflow-hidden group"
        >
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-deep-purple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-center mb-8 relative z-10">
                <h2 className="text-2xl font-serif font-bold text-gradient">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </h2>
                <div className="flex space-x-2">
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Share">
                        <Share2 className="w-5 h-5 text-gray-300" />
                    </button>
                    <button onClick={() => setLoading(true)} className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Refresh">
                        <RefreshCw className="w-5 h-5 text-gray-300" />
                    </button>
                </div>
            </div>

            <p className="text-lg text-gray-200 leading-relaxed mb-8 italic border-l-4 border-gold-accent pl-4">
                "{data.description}"
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 relative z-10">
                <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5 group-hover:border-white/10 transition-colors">
                    <span className="block text-2xl font-bold text-gold-accent mb-1">{data.luckyNumber}</span>
                    <span className="text-xs text-mystic-lavender/40 uppercase tracking-wider">Lucky Number</span>
                </div>
                <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5 group-hover:border-white/10 transition-colors">
                    <span className="block text-lg font-bold text-purple-400 mb-1">{data.luckyColor}</span>
                    <span className="text-xs text-mystic-lavender/40 uppercase tracking-wider">Lucky Color</span>
                </div>
                <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5 group-hover:border-white/10 transition-colors">
                    <span className="block text-lg font-bold text-blue-400 mb-1">{data.mood}</span>
                    <span className="text-xs text-mystic-lavender/40 uppercase tracking-wider">Mood</span>
                </div>
                <div className="bg-black/20 p-4 rounded-xl text-center border border-white/5 group-hover:border-white/10 transition-colors">
                    <span className="block text-lg font-bold text-pink-400 mb-1">{data.compatibility}</span>
                    <span className="text-xs text-mystic-lavender/40 uppercase tracking-wider">Soulmate</span>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="bg-red-500/20 p-2 rounded-lg"><Heart className="w-5 h-5 text-red-500" /></div>
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Love & Relationships</span>
                            <span className="font-bold">85%</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-gradient-to-r from-red-500 to-pink-500" />
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-blue-500/20 p-2 rounded-lg"><Briefcase className="w-5 h-5 text-blue-500" /></div>
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Career & Money</span>
                            <span className="font-bold">92%</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ duration: 1, delay: 0.7 }} className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" />
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-green-500/20 p-2 rounded-lg"><Zap className="w-5 h-5 text-green-500" /></div>
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Health & Energy</span>
                            <span className="font-bold">78%</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: '78%' }} transition={{ duration: 1, delay: 0.9 }} className="h-full bg-gradient-to-r from-green-500 to-emerald-500" />
                        </div>
                    </div>
                </div>
            </div>

        </motion.div>
    );
};

export default HoroscopeDisplay;
