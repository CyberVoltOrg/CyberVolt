"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const posts = [
    {
        title: "The Future of Offline-First Architectures",
        excerpt: "Why local-first software is the only viable path for robust distributed systems.",
        category: "System Architecture",
        date: "Oct 12, 2024",
        readTime: "5 min read",
        slug: "offline-first-future",
        image: "bg-slate-100" // Placeholder
    },
    {
        title: "Scaling Next.js on the Edge",
        excerpt: "Strategies for achieving sub-50ms latency globally using Vercel Edge Functions.",
        category: "Performance Engineering",
        date: "Sep 28, 2024",
        readTime: "8 min read",
        slug: "scaling-nextjs-edge",
        image: "bg-slate-100"
    },
    {
        title: "Cyber-Physical System Security",
        excerpt: "Defending critical infrastructure against AI-driven threats.",
        category: "Security Research",
        date: "Aug 15, 2024",
        readTime: "12 min read",
        slug: "cps-security",
        image: "bg-slate-100"
    },
    {
        title: "Design Engineering at Scale",
        excerpt: "Bridging the gap between Figma and Production with automated design tokens.",
        category: "Design Systems",
        date: "Jul 10, 2024",
        readTime: "6 min read",
        slug: "design-engineering",
        image: "bg-slate-100"
    },
    {
        title: "The Psychology of Waiting",
        excerpt: "How motion design alters perceived latency in high-performance applications.",
        category: "UX / Motion",
        date: "Jun 22, 2024",
        readTime: "4 min read",
        slug: "psychology-of-waiting",
        image: "bg-slate-100"
    }
];

export default function BlogPage() {
    return (
        <main className="bg-white min-h-screen pt-40 pb-32">
            <div className="container mx-auto px-6">
                <header className="mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h1 className="text-6xl md:text-9xl font-bold text-slate-900 mb-8 font-jakarta tracking-tight leading-[0.9]">
                            Engineering <br /> Journal.
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 max-w-2xl font-light leading-relaxed">
                            Deep dives into system architecture, performance engineering, and the future of digital infrastructure.
                        </p>
                    </motion.div>
                </header>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            <Link href={`/blog/${post.slug}`} className="block h-full">
                                {/* Image Placeholder with Micro-Zoom */}
                                <div className="overflow-hidden rounded-2xl mb-8 border border-slate-100 aspect-[4/3] bg-[#F6F8FF] relative">
                                    <div className="absolute inset-0 bg-slate-200/50 group-hover:scale-105 transition-transform duration-700 ease-out" />
                                </div>

                                {/* Meta Data */}
                                <div className="flex items-center justify-between text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-4">
                                    <span className="text-blue-600">{post.category}</span>
                                    <span>{post.readTime}</span>
                                </div>

                                {/* Title */}
                                <h2 className="text-3xl font-bold text-slate-900 mb-4 font-jakarta leading-tight group-hover:text-blue-600 transition-colors">
                                    {post.title}
                                </h2>

                                {/* Excerpt */}
                                <p className="text-slate-500 leading-relaxed mb-auto">
                                    {post.excerpt}
                                </p>

                                {/* Date Footer */}
                                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-slate-400 text-sm">
                                    <span>{post.date}</span>
                                    <ArrowUpRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-blue-600" />
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </div>
        </main>
    );
}
