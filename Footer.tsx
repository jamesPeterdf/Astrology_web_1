import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Twitter, Instagram, Send, Star, Zap, Globe } from 'lucide-react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        product: [
            { name: 'Daily Horoscope', href: '/horoscope' },
            { name: 'Moon Phase', href: '/moon-phase' },
            { name: 'Kundli Generator', href: '/kundli' },
            { name: 'Compatibility', href: '/compatibility' },
            { name: 'AI Oracle', href: '/chat' },
        ],
        company: [
            { name: 'About Us', href: '#' },
            { name: 'Cosmic Blog', href: '#' },
            { name: 'Careers', href: '#' },
            { name: 'Contact', href: '#' },
        ],
        resources: [
            { name: 'Privacy Policy', href: '#' },
            { name: 'Terms of Service', href: '#' },
            { name: 'Support Center', href: '#' },
        ]
    };

    return (
        <footer className="relative w-full border-t border-white/10 overflow-hidden mt-20">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-deep-purple to-transparent opacity-50" />

            <div className="absolute inset-0 bg-cosmic-navy/80 backdrop-blur-md z-0" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="inline-block"
                        >
                            <span className="text-3xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-accent to-deep-purple">
                                JOSIYAREY
                            </span>
                        </motion.div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Unlock the secrets of the cosmos. Your personal AI-powered astrological guide for destiny, love, and self-discovery.
                        </p>
                        <div className="flex space-x-4">
                            {[Twitter, Instagram, Github, Globe].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ y: -3, color: '#ffd700' }}
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 border border-white/10 hover:border-gold-accent/50 transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="text-white font-serif font-bold mb-6 flex items-center gap-2">
                            <Star className="w-4 h-4 text-gold-accent" /> Product
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif font-bold mb-6 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-deep-purple" /> Company
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-serif font-bold mb-6">Stay Connected</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Subscribe to get daily cosmic insights delivered to your inbox.
                        </p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-deep-purple focus:ring-1 focus:ring-deep-purple transition-all"
                                />
                                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-gradient-to-r from-deep-purple to-cosmic-blue rounded-md text-white hover:shadow-lg hover:shadow-deep-purple/30 transition-shadow">
                                    <Send className="w-3 h-3" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {currentYear} JOSIYAREY. All rights reserved.
                    </p>

                    <motion.div
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                        whileHover={{ scale: 1.05, borderColor: 'rgba(124, 58, 237, 0.5)' }}
                    >
                        <span className="text-sm text-gray-400">Created by</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-accent to-deep-purple font-bold font-serif">
                            James Peter
                        </span>
                        <Heart className="w-3 h-3 text-red-500 animate-pulse fill-current" />
                    </motion.div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
