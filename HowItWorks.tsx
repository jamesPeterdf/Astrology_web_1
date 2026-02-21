import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Cpu, Sparkles } from 'lucide-react';

const StepCard = ({ icon: Icon, step, title, description, delay }: { icon: any, step: string, title: string, description: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6 }}
        className="relative flex flex-col items-center text-center p-6"
    >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cosmic-navy to-deep-purple border border-white/10 flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-deep-purple/20 group hover:scale-110 transition-transform duration-300">
            <Icon className="w-10 h-10 text-gold-accent group-hover:text-white transition-colors" />
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gold-accent flex items-center justify-center text-cosmic-navy font-bold shadow-md">
                {step}
            </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-3 font-serif">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{description}</p>
    </motion.div>
);

const HowItWorks: React.FC = () => {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 my-24 relative z-10">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                    Your Journey to <span className="text-gradient">Cosmic Clarity</span>
                </h2>
                <p className="text-gray-400">Three simple steps to unlock the universe's secrets.</p>
            </div>

            <div className="relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-[2.5rem] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-deep-purple/50 to-transparent z-0" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <StepCard
                        icon={UserPlus}
                        step="1"
                        title="Share Your Details"
                        description="Enter your birth date, time, and location to create your unique astrological profile."
                        delay={0}
                    />
                    <StepCard
                        icon={Cpu}
                        step="2"
                        title="AI Analysis"
                        description="Our advanced AI engine processes your chart against ancient Vedic scriptures and planetary data."
                        delay={0.2}
                    />
                    <StepCard
                        icon={Sparkles}
                        step="3"
                        title="Reveal Destiny"
                        description="Receive instant, personalized insights, predictions, and remedies tailored to your life path."
                        delay={0.4}
                    />
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
