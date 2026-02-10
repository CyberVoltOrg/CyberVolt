"use client";

import { motion } from "framer-motion";
import { Server, Cpu, Globe, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const products = [
    {
        id: "smart-grid-defense",
        title: "Smart Grid Defense",
        positioning: "National Infrastructure Security",
        description: "Autonomous threat detection system for high-voltage power grids. Capable of identifying and neutralizing cyber-physical attacks in real-time using distributed edge intelligence.",
        capabilities: ["Real-time Anomaly Detection", "Physics-Based Validation", "Autonomous Islanding"],
        tech: "Rust / Python / SCADA",
        imageGradient: "from-blue-600/20 to-indigo-600/20",
        icon: Server
    },
    {
        id: "neural-interface",
        title: "Neural Interface",
        positioning: "Next-Gen LLM Interaction",
        description: "A high-fidelity interface for large language models, designed for minimal latency and maximum cognitive bandwidth. optimizing the bond between human intent and machine execution.",
        capabilities: ["Zero-Latency Streaming", "Contextual Memory", "Multi-Modal Input"],
        tech: "TensorFlow / WebGL",
        imageGradient: "from-purple-600/20 to-pink-600/20",
        icon: Cpu
    },
    {
        id: "edge-compute-node",
        title: "Edge Compute Node",
        positioning: "Distributed Application Delivery",
        description: "A decentralized computing architecture that pushes application logic to the absolute edge of the network, ensuring single-digit millisecond latency for global users.",
        capabilities: ["Global Replication", "WASM Runtime", " CRDT Synchronization"],
        tech: "Go / WASM",
        imageGradient: "from-emerald-600/20 to-teal-600/20",
        icon: Globe
    },
];

export default function Products() {
    return (
        <section id="products" className="py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-24 max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-jakarta tracking-tight">
                        Product Ecosystem
                    </h2>
                    <p className="text-lg text-slate-500 font-light leading-relaxed">
                        Precision-engineered solutions for critical digital infrastructure.
                        Designed for scale, reliability, and performance.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Link href={`/products/${product.id}`} className="group block">
                                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col md:flex-row h-auto md:h-[400px]">

                                    {/* Product Image Section (Top/Left) */}
                                    <div className={`w-full md:w-5/12 h-64 md:h-full bg-slate-100 relative overflow-hidden`}>
                                        <div className={`absolute inset-0 bg-gradient-to-br ${product.imageGradient} opacity-50 group-hover:opacity-70 transition-opacity duration-500`} />

                                        {/* Abstract geometric representation */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <product.icon size={80} strokeWidth={1} className="text-slate-900/10 group-hover:scale-110 transition-transform duration-700 ease-out" />
                                        </div>

                                        {/* Subtle pattern overlay */}
                                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                    </div>

                                    {/* Product Details Section (Bottom/Right) */}
                                    <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900">
                                                    <product.icon size={16} />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                                                    {product.positioning}
                                                </span>
                                            </div>

                                            <h3 className="text-3xl font-bold text-slate-900 mb-6 font-jakarta">
                                                {product.title}
                                            </h3>

                                            <p className="text-lg text-slate-500 leading-relaxed font-light mb-8 max-w-xl">
                                                {product.description}
                                            </p>

                                            <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8">
                                                {product.capabilities.map((cap) => (
                                                    <div key={cap} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                                                        {cap}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                                            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                                                Tech Stack: <span className="text-slate-600">{product.tech}</span>
                                            </span>

                                            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                View Architecture
                                                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
