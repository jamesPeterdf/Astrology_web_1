import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    delay?: number;
    to?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, delay = 0, to = "/horoscope" }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="group relative p-8 bg-void-dark/40 border border-white/5 hover:border-deep-purple/50 transition-all duration-500 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-deep-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-full bg-white/5 group-hover:bg-deep-purple/20 transition-colors duration-300 border border-white/5 group-hover:border-deep-purple/30">
                    <Icon className="w-8 h-8 text-mystic-lavender group-hover:text-gold-accent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-accent transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {description}
                </p>

                <Link to={to} className="mt-4 px-6 py-2 border border-white/20 text-xs tracking-widest uppercase hover:bg-white/10 hover:border-gold-accent/50 transition-all text-gray-300 group-hover:text-white flex items-center gap-2">
                    Learn More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </motion.div>
    );
};

export default FeatureCard;
