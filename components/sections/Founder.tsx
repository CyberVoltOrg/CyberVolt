"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Founder() {
    return (
        <section className="py-32 bg-[#F6F8FF] overflow-hidden">
            <div className="container mx-auto px-6 relative">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 font-jakarta text-slate-900">
                            The Mind Behind <br />
                            <span className="text-[#2F55FF]">CyberVolt.</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light mb-12">
                            Managed by <span className="text-slate-900 font-semibold tracking-tight">Harsh Makadiya</span> — <span className="text-slate-900">System Architect</span> & <span className="text-slate-900">Product Designer</span>.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12 text-left">
                            {["Scalable Systems", "Micro-Frontends", "Design Engineering", "Cloud Architecture", "Interaction Design", "Performance Opt."].map((skill) => (
                                <div key={skill} className="flex items-center gap-3 text-sm font-mono text-slate-600">
                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                                    {skill}
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-bold tracking-wide hover:bg-blue-600 transition-all duration-300 shadow-xl shadow-slate-200"
                        >
                            View Full Portfolio
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>

                {/* Abstract Background - Subtle Light Theme Version */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[120px] -z-10 pointer-events-none" />
            </div>
        </section>
    );
}
