import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Sparkles, Wand2 } from 'lucide-react';
import clsx from 'clsx';
import { getChatResponse, initializeAI, type ChatHistory } from '../../services/ai';
import { db } from '../../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}


const initialMessages: Message[] = [
    {
        id: '1',
        text: "Vanakkam! I am Josiyarey. The stars have aligned to bring you here. relationships, career, or destiny - what secrets shall we uncover today?",
        sender: 'ai',
        timestamp: new Date(),
    },
];

const ChatInterface: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isModelLoading, setIsModelLoading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState('Connecting to Cosmic Intelligence...');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const init = async () => {
            try {
                await initializeAI((progress) => {
                    setLoadingProgress(progress);
                });
                setIsModelLoading(false);
            } catch (error) {
                setLoadingProgress("Failed to connect to the stars. Please refresh.");
                console.error(error);
            }
        };
        init();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, loadingProgress]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            await addDoc(collection(db, 'chats'), {
                text: userMsg.text,
                sender: 'user',
                timestamp: userMsg.timestamp,
                sessionId: 'anonymous-session' // In real app, use auth user ID
            });
        } catch (error) {
            console.error("Error adding document: ", error);
        }

        // Get AI Response
        try {
            // Convert messages to history format
            const history: ChatHistory[] = messages.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'model',
                parts: msg.text
            }));

            const responseText = await getChatResponse(history, userMsg.text);

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: responseText,
                sender: 'ai',
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);

            try {
                await addDoc(collection(db, 'chats'), {
                    text: aiMsg.text,
                    sender: 'ai',
                    timestamp: aiMsg.timestamp,
                    sessionId: 'anonymous-session'
                });
            } catch (error) {
                console.error("Error adding document: ", error);
            }
        } catch (error) {
            console.error("Error in chat flow:", error);
            setIsTyping(false);
            // Add error message to UI if needed
        }
    };

    return (
        <div className="flex flex-col h-[600px] bg-void-dark/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-deep-purple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-black/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-deep-purple to-gold-accent flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white animate-pulse" />
                </div>
                <div>
                    <h3 className="font-serif font-bold text-white">JOSIYAREY AI</h3>
                    <p className="text-xs text-green-400 flex items-center gap-1">
                        <span className={clsx("w-2 h-2 rounded-full animate-pulse", isModelLoading ? "bg-yellow-400" : "bg-green-400")} />
                        {isModelLoading ? "Aligning Stars..." : "Online"}
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/20">
                {isModelLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center p-8 text-center"
                    >
                        <div className="w-8 h-8 rounded-full border-2 border-gold-accent border-t-transparent animate-spin mb-4" />
                        <p className="text-gold-accent text-sm font-serif">{loadingProgress}</p>
                        <p className="text-white/40 text-xs mt-2 max-w-xs">Initializing local AI model. This may take a moment...</p>
                    </motion.div>
                )}

                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={clsx(
                            "flex gap-3 max-w-[80%]",
                            msg.sender === 'user' ? "ml-auto flex-row-reverse" : ""
                        )}
                    >
                        <div className={clsx(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                            msg.sender === 'user' ? "bg-cosmic-blue" : "bg-deep-purple"
                        )}>
                            {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Wand2 className="w-5 h-5" />}
                        </div>

                        <div className={clsx(
                            "p-3 rounded-2xl text-sm leading-relaxed",
                            msg.sender === 'user'
                                ? "bg-cosmic-blue/80 text-white rounded-tr-none"
                                : "bg-white/10 text-gray-200 rounded-tl-none border border-white/5"
                        )}>
                            {msg.text}
                            <div className="text-[10px] opacity-50 mt-1 text-right">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full bg-deep-purple flex items-center justify-center shrink-0">
                            <Wand2 className="w-5 h-5" />
                        </div>
                        <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-1">
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black/20 flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask the stars..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-gold-accent/50 focus:bg-white/10 transition-colors"
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!input.trim() || isTyping || isModelLoading}
                    className="p-2 rounded-full bg-gradient-to-r from-deep-purple to-cosmic-blue text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Send className="w-5 h-5" />
                </motion.button>
            </form>
        </div>
    );
};

export default ChatInterface;
