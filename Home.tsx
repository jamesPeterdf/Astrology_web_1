import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/features/FeatureCard';
import { Star, Moon as MoonIcon, Sun, Sparkles, Heart } from 'lucide-react';
import StatsBar from '../components/features/StatsBar';
import Moon from '../components/common/Moon';
import Particles from '../components/common/Particles';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-cosmic-navy text-white overflow-hidden font-sans relative">
            <Particles />

            {/* Hero Section */}
            <section className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center px-4">
                {/* Simplified Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-deep-purple/20 rounded-full blur-[100px] animate-pulse-slow" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cosmic-blue/10 rounded-full blur-[80px]" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 space-y-6"
                >
                    <p className="text-gold-accent/80 tracking-[0.2em] text-sm uppercase">Welcome To</p>
                    <h1 className="text-5xl md:text-8xl font-serif font-bold text-white tracking-wide">
                        JOSIYAREY
                    </h1>
                    <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-deep-purple to-transparent mx-auto" />
                    <p className="text-mystic-lavender/60 max-w-lg mx-auto font-light leading-relaxed">
                        Unlock the secrets of the cosmos. Your destiny is written in the stars, waiting to be discovered through ancient wisdom and modern insight.
                    </p>

                    <div className="pt-8">
                        <Link to="/horoscope" className="relative px-8 py-3 border border-white/20 text-white hover:bg-white/5 transition-all duration-300 uppercase tracking-widest text-sm group">
                            <span className="relative z-10">Schedule a Reading</span>
                            <div className="absolute inset-0 border border-white/0 group-hover:border-gold-accent/30 transition-all duration-500 scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-100" />
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Sacred Geometry Section */}
            <section className="py-32 relative flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-purple/5 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex justify-center relative"
                    >
                        {/* Glow behind moon */}
                        <div className="absolute inset-0 bg-gold-accent/5 blur-[100px] rounded-full" />
                        <Moon />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-left space-y-6"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                            We Can Help Find Your <span className="text-deep-purple">Future</span>
                        </h2>
                        <p className="text-gray-400 font-light leading-relaxed">
                            Through the alignment of planets and the phases of the moon, we interpret the cosmic language.
                            Our AI-enhanced oracle provides deep insights into your life's path, relationships, and career.
                        </p>
                        <Link to="/chat" className="inline-block px-8 py-3 bg-deep-purple hover:bg-deep-purple/80 text-white transition-colors uppercase tracking-widest text-xs font-bold mt-4">
                            Learn More
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features / Know Yourself */}
            <section className="py-32 relative bg-void-dark/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-serif">Know Yourself Through The Stars</h2>
                        <div className="w-16 h-[2px] bg-gold-accent mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-white/5">
                        <FeatureCard
                            icon={MoonIcon}
                            title="Daily Horoscope"
                            description="Daily predictions for your sign."
                            delay={0.1}
                            to="/horoscope"
                        />
                        <FeatureCard
                            icon={Sparkles}
                            title="AI Oracle"
                            description="Chat with the ancient wisdom."
                            delay={0.2}
                            to="/chat"
                        />
                        <FeatureCard
                            icon={Star}
                            title="Kundli Charts"
                            description="Detailed birth chart analysis."
                            delay={0.3}
                            to="/kundli"
                        />
                        <FeatureCard
                            icon={Heart}
                            title="Compatibility"
                            description="Check relationship synergy."
                            delay={0.4}
                            to="/compatibility"
                        />
                        <FeatureCard
                            icon={Sun}
                            title="Moon Phases"
                            description="Track the lunar cycle."
                            delay={0.5}
                            to="/moon-phase"
                        />
                        <div className="p-8 border-r border-b border-white/5 bg-void-dark/40 flex items-center justify-center">
                            <Link to="/horoscope" className="text-gold-accent hover:text-white transition-colors font-serif italic text-lg">
                                View All Features &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Moon Phases Visual (Decorative) */}
            <section className="py-24 text-center">
                <div className="relative inline-flex items-center justify-center gap-8 md:gap-16 opacity-60">
                    {[0, 25, 50, 75, 100, 75, 50, 25].map((phase, i) => (
                        <div key={i} className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/20 relative overflow-hidden bg-black">
                            <div
                                className="absolute inset-0 bg-white"
                                style={{
                                    transform: `translateX(${phase - 50}%)`,
                                    borderRadius: '50%'
                                }}
                            />
                        </div>
                    ))}
                </div>
                <h3 className="mt-8 text-xl font-serif text-gold-accent tracking-widest uppercase">Phases of Destiny</h3>
            </section>

            {/* Testimonials */}
            <div className="py-24 w-full max-w-5xl mx-auto px-4 text-center relative z-10 mb-20">
                <h2 className="text-3xl font-serif font-bold mb-12">What Our Seekers Say</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm text-left">
                            <div className="flex gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 text-gold-accent fill-current" />)}
                            </div>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">"The insights I gained were profound. Josiyarey isn't just an app, it's a spiritual tool."</p>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gray-700 rounded-full" />
                                <div>
                                    <p className="text-white text-sm font-bold">Seeker {i}</p>
                                    <p className="text-xs text-gray-500">Verified User</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <StatsBar />
        </div>
    );
};

export default Home;
