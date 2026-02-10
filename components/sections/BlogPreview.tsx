"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const posts = [
    {
        title: "The Future of Offline-First Architectures",
        excerpt: "Why local-first software is the only viable path for robust distributed systems.",
        time: "5 min read",
        slug: "offline-first-future"
    },
    {
        title: "Scaling Next.js on the Edge",
        excerpt: "Strategies for achieving sub-50ms latency globally using Vercel Edge Functions.",
        time: "8 min read",
        slug: "scaling-nextjs-edge"
    },
    {
        title: "Cyber-Physical System Security",
        excerpt: "Defending critical infrastructure against AI-driven threats.",
        time: "12 min read",
        slug: "cps-security"
    }
];

export default function BlogPreview() {
    return (
        <section className="py-24 bg-[#F6F8FF] border-b border-slate-200">
            <div className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-jakarta">Insights</h2>
                        <h3 className="text-xl text-slate-500 font-light">From the Lab / Latest Thinking</h3>
                    </div>
                    <Link href="/blog" className="px-6 py-3 border border-slate-200 rounded-full text-sm font-semibold text-slate-900 flex items-center gap-2 hover:bg-slate-900 hover:text-white transition-all duration-300">
                        View All Articles <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map((post, i) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Link href={`/blog/${post.slug}`} className="group block h-full p-8 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 bg-white">
                                <div className="text-xs font-medium text-blue-600 mb-4">{post.time}</div>
                                <h4 className="text-xl font-bold text-slate-900 mb-4 font-jakarta group-hover:text-blue-600 transition-colors leading-tight">
                                    {post.title}
                                </h4>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    {post.excerpt}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
