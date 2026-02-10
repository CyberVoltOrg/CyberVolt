"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, X, Upload } from "lucide-react";

export default function Contact() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    return (
        <section id="contact" className="py-32 bg-white flex items-center justify-center min-h-[600px] overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <AnimatePresence mode="wait">
                    {!isExpanded ? (
                        <div className="flex flex-col items-center justify-center">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="text-4xl md:text-6xl font-bold text-slate-900 mb-12 text-center font-jakarta tracking-tight"
                            >
                                Architecture for the <br /> Next Generation.
                            </motion.h2>

                            <motion.button
                                layoutId="portal-container"
                                onClick={() => setIsExpanded(true)}
                                className="group relative px-12 py-6 bg-[#F6F8FF] border border-slate-200 text-slate-900 text-lg font-bold rounded-full overflow-hidden hover:border-slate-300 transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-4">
                                    Tell Us About Yourself
                                    <ArrowRight className="w-5 h-5 text-blue-600 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2" />
                                </span>
                            </motion.button>
                        </div>
                    ) : (
                        <motion.div
                            layoutId="portal-container"
                            className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100"
                        >
                            <div className="p-8 md:p-12">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                                        Access Network
                                    </h3>
                                    <button
                                        onClick={() => setIsExpanded(false)}
                                        className="p-2 rounded-full hover:bg-slate-50 text-slate-400 transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <AnimatePresence mode="wait">
                                    {isSubmitted ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="py-12 flex flex-col items-center text-center"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-slate-50 text-blue-600 flex items-center justify-center mb-6">
                                                <CheckCircle2 size={32} />
                                            </div>
                                            <h4 className="text-2xl font-bold text-slate-900 mb-2">Protocol Initiated</h4>
                                            <p className="text-slate-500 max-w-sm">
                                                We have received your signal. Our engineering team will review your profile and respond via secure channel.
                                            </p>
                                            <button
                                                onClick={() => { setIsSubmitted(false); setIsExpanded(false); }}
                                                className="mt-8 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
                                            >
                                                Close Portal
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-8">
                                            <div className="grid md:grid-cols-2 gap-8">
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Identity</label>
                                                    <input required type="text" className="w-full text-lg border-b border-slate-200 pb-2 focus:border-blue-600 outline-none transition-colors bg-transparent placeholder:text-slate-300 text-slate-900" placeholder="Full Name" />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Coordinates</label>
                                                    <input required type="text" className="w-full text-lg border-b border-slate-200 pb-2 focus:border-blue-600 outline-none transition-colors bg-transparent placeholder:text-slate-300 text-slate-900" placeholder="Email or Phone" />
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-8">
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Domain</label>
                                                    <select className="w-full text-lg border-b border-slate-200 pb-2 focus:border-blue-600 outline-none transition-colors bg-transparent text-slate-900">
                                                        <option>Engineering Leadership</option>
                                                        <option>System Architecture</option>
                                                        <option>Product Design</option>
                                                        <option>Venture Capital</option>
                                                        <option>Other</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Active Build</label>
                                                    <input type="text" className="w-full text-lg border-b border-slate-200 pb-2 focus:border-blue-600 outline-none transition-colors bg-transparent placeholder:text-slate-300 text-slate-900" placeholder="What are you building?" />
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Collaboration Signal</label>
                                                <textarea required rows={3} className="w-full text-lg border-b border-slate-200 pb-2 focus:border-blue-600 outline-none transition-colors bg-transparent placeholder:text-slate-300 text-slate-900 resize-none" placeholder="Briefly describe how we might work together..." />
                                            </div>

                                            <div className="space-y-3">
                                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Additional Data</label>
                                                <div className="flex items-center gap-4 p-4 border border-dashed border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-colors cursor-pointer">
                                                    <Upload size={20} />
                                                    <span className="text-sm font-medium">Attach Brief / Deck (Optional)</span>
                                                </div>
                                            </div>

                                            <div className="pt-4">
                                                <button
                                                    disabled={isSubmitting}
                                                    className="w-full h-14 bg-slate-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-3 shadow-xl shadow-slate-200"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <Loader2 className="animate-spin" /> PROCESSING...
                                                        </>
                                                    ) : (
                                                        <>
                                                            Transmit Signal <ArrowRight size={18} />
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
