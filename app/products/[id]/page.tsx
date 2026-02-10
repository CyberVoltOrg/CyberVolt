"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Download, Play } from "lucide-react";

export default function ProductDetail() {
    const params = useParams();
    const id = params.id as string;

    // In a real app, fetch data based on ID.
    const title = id.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

    return (
        <main className="bg-white min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6">
                <Link href="/products" className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-12 transition-colors">
                    <ArrowLeft size={16} className="mr-2" /> Back to Products
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 font-jakarta max-w-4xl">
                            {title}
                        </h1>
                        <div className="flex flex-wrap gap-3">
                            {["Next.js", "TypeScript", "Rust", "AWS"].map(tech => (
                                <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold uppercase tracking-wider">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Hero Image / Video Placeholder */}
                    <div className="w-full h-[400px] md:h-[600px] bg-slate-900 rounded-3xl mb-16 relative overflow-hidden flex items-center justify-center group cursor-pointer">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <Play size={32} fill="currentColor" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-16">
                        <div className="md:col-span-2 space-y-12">
                            <section>
                                <h2 className="text-2xl font-bold text-slate-900 mb-6">The Problem</h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Traditional systems falter under extreme load. {title} was engineered to solve the concurrency bottleneck inherent in legacy architectures. By leveraging edge computing and optimistic UI updates, we achieve sub-50ms latency regardless of user location.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-slate-900 mb-6">Core Features</h2>
                                <ul className="space-y-4">
                                    {[
                                        "Real-time state synchronization via WebSockets.",
                                        "Offline-first capability with CRDTs.",
                                        "End-to-end encryption for all data streams.",
                                        "Automated scaling based on predictive traffic models."
                                    ].map(feature => (
                                        <li key={feature} className="flex items-start gap-3 text-slate-600">
                                            <div className="mt-1 w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                                                <Check size={12} />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        <div className="space-y-8">
                            <div className="p-8 bg-[#F6F8FF] rounded-2xl border border-slate-100">
                                <h3 className="font-bold text-slate-900 mb-2">Project Stats</h3>
                                <div className="space-y-4 font-mono text-sm text-slate-600">
                                    <div className="flex justify-between border-b border-slate-200 pb-2">
                                        <span>Status</span>
                                        <span className="text-green-600 font-bold">Live</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 pb-2">
                                        <span>Version</span>
                                        <span>2.4.0</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 pb-2">
                                        <span>License</span>
                                        <span>MIT</span>
                                    </div>
                                </div>
                                <button className="w-full mt-8 py-4 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
                                    <Download size={18} /> Download Build
                                </button>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>
        </main>
    );
}
