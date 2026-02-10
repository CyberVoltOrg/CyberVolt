"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Upload, X } from "lucide-react";
import Link from "next/link";

export default function ConnectPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate network request
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-white pt-32 pb-24 px-6 relative">
            {/* Close/Back Button - Absolute Positioned for precision */}
            <div className="absolute top-12 right-12 z-10">
                <Link href="/" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors text-slate-400 hover:text-slate-900">
                    <X size={20} />
                </Link>
            </div>

            <div className="container mx-auto max-w-[720px]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <header className="mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-[#0B1220] mb-6 font-jakarta tracking-tight">
                            Introduce Yourself.
                        </h1>
                        <p className="text-xl text-slate-500 font-light leading-relaxed">
                            Tell us what you're building, exploring, or envisioning.
                        </p>
                    </header>

                    <AnimatePresence mode="wait">
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="py-24 flex flex-col items-center text-center bg-[#F6F8FF] rounded-3xl border border-slate-100 p-12"
                            >
                                <div className="w-16 h-16 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center mb-6 shadow-xl shadow-blue-900/20">
                                    <CheckCircle2 size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#0B1220] mb-4 font-jakarta">Inquiry Received.</h3>
                                <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                                    We have logged your introduction. If there is alignment, our team will initiate a secure channel.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-sm font-bold text-[#1E3A8A] hover:text-[#0B1220] transition-colors underline decoration-blue-200 underline-offset-4"
                                >
                                    Submit another inquiry
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12">
                                {/* Identity Block */}
                                <section className="space-y-8">
                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-[#0B1220]">Full Name</label>
                                        <input required type="text" className="w-full text-lg border-b border-slate-200 pb-3 focus:border-[#1E3A8A] outline-none transition-colors bg-transparent placeholder:text-slate-300 text-[#0B1220] rounded-none" placeholder="e.g. Sarah Connor" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-[#0B1220]">Email Address</label>
                                        <input required type="email" className="w-full text-lg border-b border-slate-200 pb-3 focus:border-[#1E3A8A] outline-none transition-colors bg-transparent placeholder:text-slate-300 text-[#0B1220] rounded-none" placeholder="name@organization.com" />
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <label className="block text-sm font-semibold text-[#0B1220]">Affiliation</label>
                                            <select className="w-full text-lg border-b border-slate-200 pb-3 focus:border-[#1E3A8A] outline-none transition-colors bg-transparent text-[#0B1220] rounded-none py-0">
                                                <option>Organization</option>
                                                <option>Independent</option>
                                            </select>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="block text-sm font-semibold text-[#0B1220]">Area of Interest</label>
                                            <select className="w-full text-lg border-b border-slate-200 pb-3 focus:border-[#1E3A8A] outline-none transition-colors bg-transparent text-[#0B1220] rounded-none py-0">
                                                <option>Select an area...</option>
                                                <option>Collaboration</option>
                                                <option>Research</option>
                                                <option>Product Idea</option>
                                                <option>Infrastructure</option>
                                                <option>AI Systems</option>
                                                <option>Partnership</option>
                                            </select>
                                        </div>
                                    </div>
                                </section>

                                {/* Deep Context Block */}
                                <section className="space-y-8">
                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-[#0B1220]">Tell us about your idea or vision</label>
                                        <textarea required rows={6} className="w-full text-lg border border-slate-200 p-4 rounded-xl focus:border-[#1E3A8A] outline-none transition-colors bg-[#F6F8FF] placeholder:text-slate-400 text-[#0B1220] resize-none" placeholder="We are building..." />
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-[#0B1220]">Supporting Material (Optional)</label>
                                        <div className="flex items-center justify-center p-8 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:text-[#1E3A8A] hover:border-[#1E3A8A] hover:bg-[#F6F8FF] transition-all cursor-pointer bg-white group">
                                            <div className="flex flex-col items-center gap-2">
                                                <Upload size={24} className="group-hover:-translate-y-1 transition-transform duration-300" />
                                                <span className="text-sm font-medium">Upload architecture, deck, or brief</span>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <div className="pt-4">
                                    <button
                                        disabled={isSubmitting}
                                        className="group w-full md:w-auto px-8 h-14 bg-[#1E3A8A] text-white font-semibold rounded-[10px] hover:bg-[#0B1220] transition-colors duration-200 flex items-center justify-center gap-3"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="animate-spin" size={18} /> Processing...
                                            </>
                                        ) : (
                                            <>
                                                Submit Inquiry <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </main>
    );
}
