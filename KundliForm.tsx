import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface KundliFormProps {
    onSubmit: (data: any) => void;
}

const KundliForm: React.FC<KundliFormProps> = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        place: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                    type="text"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Date of Birth</label>
                    <input
                        type="date"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors [color-scheme:dark]"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Time of Birth</label>
                    <input
                        type="time"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors [color-scheme:dark]"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Place of Birth</label>
                <div className="relative">
                    <input
                        type="text"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 pl-10 text-white focus:border-gold-accent focus:outline-none transition-colors"
                        placeholder="Search city..."
                        value={formData.place}
                        onChange={(e) => setFormData({ ...formData, place: e.target.value })}
                    />
                    <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-deep-purple to-cosmic-blue rounded-lg text-white font-bold shadow-lg shadow-deep-purple/50 hover:shadow-xl transition-shadow"
            >
                Generate Kundli
            </motion.button>
        </form>
    );
};

export default KundliForm;
