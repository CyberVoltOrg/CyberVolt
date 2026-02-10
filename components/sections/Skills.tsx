"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, Server, Smartphone, Shield, Zap } from "lucide-react";

const skills = [
    {
        icon: Cpu,
        title: "AI Systems Engineering",
        description: "Building intelligent agents and large-scale model inference pipelines.",
    },
    {
        icon: Shield,
        title: "Cyber-Physical Security",
        description: "Securing critical infrastructure and industrial control systems.",
    },
    {
        icon: Globe,
        title: "Full-Stack Development",
        description: "End-to-end web architecture using React, Next.js, and Node.js.",
    },
    {
        icon: Server,
        title: "Scalable Architecture",
        description: "Designing distributed systems that handle high throughput and availability.",
    },
    {
        icon: Smartphone,
        title: "Mobile Development",
        description: "Cross-platform experiences with React Native and native integrations.",
    },
    {
        icon: Zap,
        title: "Offline-First Systems",
        description: "Robust applications that function seamlessly without connectivity.",
    },
];

export default function Skills() {
    return (
        <section id="expertise" className="py-24 md:py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Technical Expertise
                        </h2>
                        <p className="text-slate-500 mt-4 md:mt-0 max-w-md text-right md:text-left">
                            Deep expertise across the entire stack, from low-level systems to
                            high-fidelity user interfaces.
                        </p>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                    >
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.title}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
                                    }
                                }}
                                className="group p-8 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-lg hover:shadow-blue-500/5 transition duration-300 hover:-translate-y-[2px]"
                            >
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <skill.icon size={24} />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {skill.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
