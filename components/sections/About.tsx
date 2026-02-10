"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 bg-slate-50/50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-tight">
                        About Me
                    </h2>

                    <div className="grid md:grid-cols-[2fr_1fr] gap-12 items-start">
                        <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
                            <p>
                                I am a product-focused engineer with a deep passion for building
                                systems that are as beautiful as they are robust. My work sits at the
                                intersection of design and engineering—where pixels meet performance.
                            </p>
                            <p>
                                Currently, I specialize in crafting high-performance web applications
                                using modern technologies like Next.js and TypeScript. I believe that
                                great software should feel invisible, enabling users to achieve their
                                goals without friction.
                            </p>
                            <p>
                                When I&apos;m not coding, I&apos;m exploring new interface paradigms or
                                optimizing developer experiences. I approach every project with a
                                mindset of craftsmanship and long-term maintainability.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                                Philosophy
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <span className="w-2 h-2 rounded-full bg-primary mt-2 mr-3" />
                                    <span className="text-slate-700">User experience first</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="w-2 h-2 rounded-full bg-primary mt-2 mr-3" />
                                    <span className="text-slate-700">Clean, scalable code</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="w-2 h-2 rounded-full bg-primary mt-2 mr-3" />
                                    <span className="text-slate-700">Pixel-perfect execution</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
