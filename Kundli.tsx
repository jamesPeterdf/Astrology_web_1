import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import KundliForm from '../components/features/KundliForm';
import KundliChart from '../components/features/KundliChart';
import { Download } from 'lucide-react';
import { db } from '../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

const Kundli: React.FC = () => {
    const [generated, setGenerated] = useState(false);
    const [data, setData] = useState<any>(null);
    const [saving, setSaving] = useState(false);

    const handleGenerate = (formData: any) => {
        // Mock chart data generation
        const mockPlanets = [
            { name: 'Sun', degree: Math.random() * 360, sign: 'Leo' },
            { name: 'Moon', degree: Math.random() * 360, sign: 'Cancer' },
            { name: 'Mars', degree: Math.random() * 360, sign: 'Aries' },
            { name: 'Ven', degree: Math.random() * 360, sign: 'Libra' },
            { name: 'Jup', degree: Math.random() * 360, sign: 'Sagittarius' },
            { name: 'Sat', degree: Math.random() * 360, sign: 'Capricorn' },
        ];

        setData({ ...formData, planets: mockPlanets });
        setGenerated(true);
    };

    const saveKundli = async () => {
        if (!data) return;
        setSaving(true);
        try {
            await addDoc(collection(db, 'kundlis'), {
                ...data,
                createdAt: new Date()
            });
            alert('Kundli saved successfully!');
        } catch (error) {
            console.error("Error saving kundli: ", error);
            alert('Failed to save Kundli.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
                    Birth Chart <span className="text-gold-accent">Generator</span>
                </h1>
                <p className="text-mystic-lavender/60 max-w-2xl mx-auto font-light leading-relaxed">
                    Create your Janam Kundli to understand your planetary positions and their influence on your life path.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <motion.div
                    layout
                    className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl w-full relative overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-32 h-32 bg-deep-purple/10 rounded-full blur-3xl" />
                    <h2 className="text-2xl font-serif font-bold mb-6 text-white relative z-10">Enter Birth Details</h2>
                    <KundliForm onSubmit={handleGenerate} />
                </motion.div>

                <AnimatePresence>
                    {generated && data && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="bg-void-dark/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col items-center relative overflow-hidden"
                        >
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-serif font-bold text-white">{data.name}'s Kundli</h2>
                                <p className="text-gray-400 text-sm">{data.date} at {data.time} • {data.place}</p>
                            </div>

                            <div className="mb-8">
                                <KundliChart planets={data.planets} />
                            </div>

                            <div className="w-full grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-white/5 p-3 rounded-lg text-center">
                                    <p className="text-xs text-gray-400">Rasi (Moon Sign)</p>
                                    <p className="font-bold text-gold-accent">Cancer</p>
                                </div>
                                <div className="bg-white/5 p-3 rounded-lg text-center">
                                    <p className="text-xs text-gray-400">Nakshatra</p>
                                    <p className="font-bold text-gold-accent">Rohini</p>
                                </div>
                            </div>

                            <div className="flex gap-4 w-full">
                                <button className="flex-1 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                                    <Download className="w-4 h-4" />
                                    Download PDF
                                </button>
                                <button
                                    onClick={saveKundli}
                                    disabled={saving}
                                    className="flex-1 py-3 bg-deep-purple/50 border border-deep-purple/50 rounded-lg hover:bg-deep-purple/70 transition-colors flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
                                >
                                    {saving ? 'Saving...' : 'Save to Cloud'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Kundli;
