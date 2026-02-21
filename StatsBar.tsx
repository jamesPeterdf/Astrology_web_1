import { motion } from 'framer-motion';
import { Users, Star, FileText } from 'lucide-react';

const StatItem = ({ icon: Icon, value, label, delay }: { icon: any, value: string, label: string, delay: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="flex flex-col items-center justify-center p-4"
        >
            <div className="w-12 h-12 rounded-full bg-gold-accent/10 flex items-center justify-center mb-3 text-gold-accent border border-gold-accent/20">
                <Icon className="w-6 h-6" />
            </div>
            <h4 className="text-3xl font-serif font-bold text-white mb-1">{value}</h4>
            <p className="text-gray-400 text-sm uppercase tracking-wider">{label}</p>
        </motion.div>
    );
}

const StatsBar: React.FC = () => {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 my-16 relative z-10">
            <div className="glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-deep-purple/5 blur-3xl rounded-full pointer-events-none" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
                    <StatItem icon={Users} value="10,000+" label="Active Users" delay={0} />
                    <StatItem icon={FileText} value="50k+" label="Horoscopes Generated" delay={0.2} />
                    <StatItem icon={Star} value="4.9/5" label="Average Rating" delay={0.4} />
                </div>
            </div>
        </div>
    );
};

export default StatsBar;
