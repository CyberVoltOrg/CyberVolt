"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/Button";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-5xl mx-auto text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                                System Online
                            </span>
                        </div>
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tight mb-10 leading-[1.1] text-slate-900 font-jakarta">
                        Engineering Intelligent <br />
                        <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#2F55FF,#6B8CFF)]">
                            Digital Infrastructure.
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-16 leading-relaxed font-light tracking-wide">
                        CYBERVOLT represents the intersection of high-performance engineering
                        and scalable architecture. We build the systems that power the future.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-8"
                    >
                        {/* Text-based Minimal CTAs */}
                        <Link
                            href="#vision"
                            className="group text-sm font-semibold uppercase tracking-widest text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2"
                        >
                            Explore Vision
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Subtle Grid Background */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
        </section>
    );
}
