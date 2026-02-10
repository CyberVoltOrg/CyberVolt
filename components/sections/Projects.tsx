"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/Button";

const projects = [
    {
        title: "Neural Search Engine",
        description: "A high-dimensional vector search engine optimized for semantic query understanding.",
        tags: ["Rust", "Python", "WebAssembly", "React"],
        image: "/project-1.jpg", // Placeholder
        color: "from-blue-500/20 to-indigo-500/20",
    },
    {
        title: "Autonomous Logistics",
        description: "Real-time fleet management system using edge-compute for optimal routing.",
        tags: ["Next.js", "Go", "gRPC", "PostgreSQL"],
        image: "/project-2.jpg",
        color: "from-emerald-500/20 to-teal-500/20",
    },
    {
        title: "Financial Sentinel",
        description: "AI-powered fraud detection system analyzing millions of transactions per second.",
        tags: ["TypeScript", "Kafka", "ClickHouse", "TensorFlow"],
        image: "/project-3.jpg",
        color: "from-orange-500/20 to-red-500/20",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 text-slate-900 font-jakarta">
                                Selected Architectures
                            </h2>
                            <p className="text-slate-500 max-w-xl text-lg font-light leading-relaxed">
                                A curated collection of robust digital systems.
                                Engineered for performance, scalability, and resilience.
                            </p>
                        </div>
                        <div className="hidden md:block pb-2">
                            <div className="h-px w-32 bg-slate-200" />
                        </div>
                    </div>

                    <motion.div
                        className="space-y-32"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.2
                                }
                            }
                        }}
                    >
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                variants={{
                                    hidden: { opacity: 0, y: 40 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
                                    }
                                }}
                                className="group grid md:grid-cols-[1.2fr_0.8fr] gap-12 md:gap-20 items-center"
                            >
                                {/* Project Visual */}
                                <div
                                    className={`
                                        order-1 ${index % 2 === 1 ? "md:order-2" : "md:order-1"}
                                        relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden
                                        bg-slate-50 border border-slate-100 shadow-sm transition-all duration-700
                                        group-hover:shadow-2xl group-hover:shadow-blue-900/5 group-hover:-translate-y-2
                                    `}
                                >
                                    {/* Abstract Tech Visual */}
                                    <div className={`absolute inset-0 opacity-30 bg-gradient-to-br ${project.color}`} />
                                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50" />

                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-xl max-w-xs transform transition-transform duration-500 group-hover:scale-105">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                                <div className="w-3 h-3 rounded-full bg-green-400" />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="h-2 w-24 bg-slate-200 rounded-full" />
                                                <div className="h-2 w-32 bg-slate-200 rounded-full" />
                                                <div className="h-2 w-20 bg-slate-200 rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Project Details */}
                                <div className={`order-2 ${index % 2 === 1 ? "md:order-1" : "md:order-2"}`}>
                                    <div className="mb-8">
                                        <h3 className="text-3xl font-bold mb-4 text-slate-900 font-jakarta">{project.title}</h3>
                                        <p className="text-slate-600 text-lg leading-relaxed font-light">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6 mb-10">
                                        <div>
                                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">
                                                Stack
                                            </span>
                                            <ul className="space-y-1">
                                                {project.tags.slice(0, 2).map(tag => (
                                                    <li key={tag} className="text-slate-700 font-medium">{tag}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">
                                                Metrics
                                            </span>
                                            <ul className="space-y-1">
                                                <li className="text-slate-700 font-medium">Global Scale</li>
                                                <li className="text-slate-700 font-medium">&lt; 50ms Latency</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-5">
                                        <a
                                            href="#"
                                            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-slate-900 text-white font-medium transition-transform hover:scale-105 active:scale-95"
                                        >
                                            View Case Study
                                            <ArrowUpRight size={16} className="ml-2" />
                                        </a>
                                        <a
                                            href="#"
                                            className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                                            aria-label="View Source Code"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
