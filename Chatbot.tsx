import React from 'react';
import { motion } from 'framer-motion';
import ChatInterface from '../components/features/ChatInterface';

const Chatbot: React.FC = () => {
    return (
        <div className="py-12 px-4 max-w-4xl mx-auto min-h-[calc(100vh-4rem)] flex flex-col justify-center">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
                    Cosmic <span className="text-deep-purple">AI Oracle</span>
                </h1>
                <p className="text-mystic-lavender/60 max-w-xl mx-auto font-light leading-relaxed">
                    Connect with the ancient wisdom of JOSIYAREY. Ask about your destiny, relationships, or what the stars hold for you.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full relative z-10"
            >
                <ChatInterface />
            </motion.div>
        </div>
    );
};

export default Chatbot;
