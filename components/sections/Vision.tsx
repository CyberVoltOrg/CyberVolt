"use client";

import { motion } from "framer-motion";
import { Brain, Shield, Server, Wifi, Smartphone, Globe } from "lucide-react";

const domains = [
    {
        title: "AI Systems",
        description: "Large Language Models & Neural Networks.",
        icon: Brain,
    },
    {
        title: "Cyber-Physical Security",
        description: "Protecting critical infrastructure.",
        icon: Shield,
    },
    {
        title: "Intelligent Infrastructure",
        description: "Self-healing distributed systems.",
        icon: Server,
    },
    {
        title: "Offline-First Platforms",
        description: "Resilient local-first architectures.",
        icon: Wifi,
    },
    {
        title: "Advanced Mobile Systems",
        description: "High-performance native experiences.",
        icon: Smartphone,
    },
    {
        title: "Global Edge Networks",
        description: "Low-latency content delivery.",
        icon: Globe,
    },
];

export default function Vision() {
    return (
        <section id="vision" className="py-32 bg-[#F6F8FF]">
            <div className="container mx-auto px-6">

                {/* Vision & Mission Split */}
                <div className="grid md:grid-cols-2 gap-16 md:gap-24 mb-32 border-b border-slate-200 pb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-xs font-bold uppercase tracking-widest text-[#2F55FF] mb-6">Our Vision</h3>
                        <p className="text-3xl md:text-4xl font-medium text-slate-900 leading-tight font-jakarta">
                            To architect a digital future where systems are not just tools, but intelligent extensions of human potential.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Our Mission</h3>
                        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light">
                            We bridge the gap between theoretical research and production-grade engineering, building robust, scalable, and secure platforms for the next generation of the web.
                        </p>
                    </motion.div>
                </div>

                {/* Work Domains */}
                <div>
                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-12"
                    >
                        Work Domains
                    </motion.h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {domains.map((domain, index) => (
                            <motion.div
                                key={domain.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group p-8 bg-white rounded-2xl hover:bg-slate-900 hover:text-white transition-all duration-500 cursor-default border border-slate-100 shadow-[0_10px_30px_rgba(20,30,80,0.06)]"
                            >
                                <div className="mb-6 text-slate-400 group-hover:text-blue-400 transition-colors">
                                    <domain.icon size={32} strokeWidth={1.5} />
                                </div>
                                <h4 className="text-xl font-bold mb-3 font-jakarta">{domain.title}</h4>
                                <p className="text-slate-500 group-hover:text-slate-400 font-light transition-colors">
                                    {domain.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
