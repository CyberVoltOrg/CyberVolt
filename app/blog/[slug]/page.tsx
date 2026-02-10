"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

export default function BlogPost({ params }: { params: { slug: string } }) {
    // In a real app, fetch post by slug.
    const slug = params.slug;
    const title = slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

    return (
        <main className="bg-white min-h-screen pt-32 pb-24">
            <article className="container mx-auto px-6 max-w-3xl">
                <Link href="/blog" className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-12 transition-colors">
                    <ArrowLeft size={16} className="mr-2" /> Back to Transmissions
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <header className="mb-12">
                        <div className="flex items-center gap-6 text-sm font-mono text-slate-500 mb-6">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                <span>Oct 12, 2024</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} />
                                <span>5 min read</span>
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight font-jakarta mb-8">
                            {title}
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed">
                            A deep dive into the architectural decisions behind our latest offline-first protocol.
                        </p>
                    </header>

                    <div className="prose prose-lg prose-slate max-w-none">
                        <p>
                            In an era where connectivity is ubiquitous yet unreliable, the paradigm of "offline-first" builds resilience into the very fabric of our applications. At CyberVolt, we do not treat the network as a guarantee, but as an enhancement.
                        </p>
                        <h3>The Fallacy of Always-On</h3>
                        <p>
                            Distributed systems often assume a constant uplink. This assumption leads to fragile user experiences and data loss. By inverting the model—persisting state locally first and synchronizing opportunistically—we create interfaces that feel instantaneous and robust.
                        </p>
                        <h3>CRDTs and Eventual Consistency</h3>
                        <p>
                            Conflict-free Replicated Data Types (CRDTs) allow us to merge concurrent changes without central coordination. This mathematical certainty is the bedrock of our sync engine...
                        </p>
                        {/* More content would go here */}
                    </div>
                </motion.div>
            </article>
        </main>
    );
}
