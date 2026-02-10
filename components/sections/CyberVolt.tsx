"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Cloud, Code2, Database, Globe, Layers, ShieldCheck } from "lucide-react";

const features = [
    {
        title: "Architecture",
        description: "Scalable, resilient system design.",
        icon: Layers,
    },
    {
        title: "Full-Stack Engineering",
        description: "End-to-end type-safe development.",
        icon: Code2,
    },
    {
        title: "Cloud Infrastructure",
        description: "AWS / Vercel / Docker expertise.",
        icon: Cloud,
    },
    {
        title: "Security",
        description: "Enterprise-grade protection standards.",
        icon: ShieldCheck,
    },
];

export default function CyberVolt() {
    return (
        <section id="cybervolt" className="py-24 md:py-32 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 font-jakarta"
                        >
                            The CyberVolt Ecosystem
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed font-light"
                        >
                            We are a technology-first research and development collective.
                            Focusing on crafting robust digital infrastructure for the modern web.
                        </motion.p>
                    </div>

                    {/* Mission Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
                            >
                                <div className="mb-6 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2 font-jakarta">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-500 font-light text-sm">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Innovation Focus */}
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-4">
                                Innovation Focus
                            </h3>
                            <h4 className="text-3xl font-bold text-slate-900 mb-6 font-jakarta">
                                Building the Next Generation of <br />
                                <span className="text-slate-400">Web Technologies.</span>
                            </h4>
                            <p className="text-slate-600 leading-relaxed mb-8 font-light">
                                From AI-integrated interfaces to real-time data streaming,
                                CyberVolt pushes the boundaries of what's possible in the browser.
                                We don't just build websites; we engineer experiences.
                            </p>
                            <a href="#projects" className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors">
                                Explore our R&D
                                <ArrowUpRight size={16} className="ml-1" />
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
                        >
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">Current Status</span>
                                </div>
                                <div className="space-y-4 font-mono text-sm text-slate-300">
                                    <div className="flex justify-between border-b border-slate-700/50 pb-2">
                                        <span>System Load</span>
                                        <span className="text-white">Normal</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-700/50 pb-2">
                                        <span>Active Projects</span>
                                        <span className="text-white">3</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-700/50 pb-2">
                                        <span>Deployment Zone</span>
                                        <span className="text-white">Global Edge</span>
                                    </div>
                                </div>
                            </div>

                            {/* Abstract Decorative Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
