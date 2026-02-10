"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Globe, Cpu, Layers, Zap, PenTool, Music, Mic, Command, Map, BookOpen, ArrowRight, Check, Send } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// --- Components ---

const SectionHeading = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <h2 className={cn("text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-8 flex items-center gap-3", className)}>
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
        {children}
    </h2>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-jakarta tracking-tight leading-tight">
        {children}
    </h3>
);

// --- Toolkit / Domains ---

const DomainCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <div className="p-8 bg-white rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 group">
        <div className="w-12 h-12 rounded-lg bg-[#F6F8FF] border border-slate-50 flex items-center justify-center text-slate-400 mb-6 group-hover:text-blue-600 group-hover:bg-blue-50/50 transition-colors">
            <Icon size={20} />
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-3 font-jakarta">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">{desc}</p>
    </div>
);

// --- Interactive Hobbies (Cognitive Playground) ---

const SketchCanvas = () => {
    const [active, setActive] = useState(false);
    return (
        <div
            className="group relative h-56 bg-white border border-slate-100 rounded-xl overflow-hidden cursor-crosshair flex items-center justify-center transition-all duration-500 hover:shadow-lg"
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
        >
            <div className="absolute top-5 left-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">01. Sketching</div>
            <PenTool size={24} className={`text-slate-300 transition-opacity duration-300 ${active ? 'opacity-0' : 'opacity-100'}`} />
            {active && (
                <svg className="absolute inset-0 w-full h-full text-slate-900 p-8" viewBox="0 0 200 100">
                    <motion.path d="M10,50 Q50,5 90,50 T190,50" fill="none" stroke="currentColor" strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1 }} />
                </svg>
            )}
        </div>
    );
};

const MusicVisualizer = () => {
    const [active, setActive] = useState(false);
    return (
        <div
            className="group relative h-56 bg-[#0B1220] rounded-xl overflow-hidden cursor-pointer flex items-center justify-center transition-all duration-500 hover:scale-[1.02]"
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
        >
            <div className="absolute top-5 left-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">02. Sonic Arch.</div>
            {!active ? <Music size={24} className="text-slate-600" /> : (
                <div className="flex items-end gap-1.5 h-10">
                    {[1, 2, 3, 4, 5].map(i => (
                        <motion.div key={i} className="w-2 bg-blue-500 rounded-t-full"
                            animate={{ height: [5, 20 + Math.random() * 20, 5] }}
                            transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.1 }} />
                    ))}
                </div>
            )}
        </div>
    );
};

const TravelMap = () => {
    const [active, setActive] = useState(false);
    return (
        <div
            className="group relative h-56 bg-white border border-slate-100 rounded-xl overflow-hidden cursor-pointer flex items-center justify-center transition-all duration-500 hover:shadow-lg"
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
        >
            <div className="absolute top-5 left-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">03. Traveling</div>
            <Map size={24} className={`text-slate-300 transition-opacity duration-300 ${active ? 'opacity-0' : 'opacity-100'}`} />
            {active && (
                <svg className="absolute inset-0 w-full h-full text-blue-500 p-6" viewBox="0 0 200 100">
                    <motion.path d="M20,80 Q100,20 180,80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} />
                    <motion.circle cx="180" cy="80" r="3" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} />
                </svg>
            )}
        </div>
    );
}

const StoryWriting = () => {
    const [active, setActive] = useState(false);
    return (
        <div
            className="group relative h-56 bg-[#F6F8FF] border border-slate-100 rounded-xl overflow-hidden cursor-pointer flex items-center justify-center transition-all duration-500 hover:shadow-lg"
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
        >
            <div className="absolute top-5 left-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">04. Writing</div>
            <BookOpen size={24} className={`text-slate-300 transition-opacity duration-300 ${active ? 'opacity-0' : 'opacity-100'}`} />
            {active && (
                <div className="space-y-3 p-10 w-full transform translate-x-4">
                    {[1, 2, 3].map((i) => (
                        <motion.div key={i} className="h-2 bg-slate-300 rounded-full"
                            style={{ width: `${90 - i * 15}%` }}
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: `${90 - i * 15}%`, opacity: 1 }}
                            transition={{ delay: i * 0.2, duration: 0.5 }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};


// --- Form ---

const ConversationForm = () => {
    return (
        <form className="space-y-6">
            <div className="hidden">
                {/* Hidden Netlify/Bot field if needed */}
            </div>
            <input placeholder="Name" className="w-full p-4 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all" />
            <input placeholder="Email" type="email" className="w-full p-4 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all" />
            <div className="grid grid-cols-2 gap-6">
                <input placeholder="Organization (Optional)" className="w-full p-4 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all" />
                <input placeholder="What are you building?" className="w-full p-4 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all" />
            </div>
            <textarea placeholder="Message..." rows={5} className="w-full p-4 bg-white rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all resize-none" />

            <button className="group w-full py-4 bg-[#0B1220] text-white rounded-xl font-semibold tracking-wide hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10">
                <span className="font-medium">Initiate Conversation</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </form>
    );
}


// --- Main Component ---

export default function Portfolio() {
    return (
        <main className="bg-white min-h-screen pt-40 pb-40">
            <div className="container mx-auto px-6 max-w-5xl">

                {/* --- SECTION 1: FOUNDER INTRO (HERO) --- */}
                <header className="mb-48">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col gap-6"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                Infrastructure-Grade Engineering
                            </span>
                            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F8FF] border border-green-200/50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                Open to New Ventures
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#0B1220] font-jakarta tracking-tight leading-[1.05]">
                            Architecting <br />
                            Intelligent Systems. <br />
                            <span className="text-slate-300">Designing Infrastructure.</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-2xl mt-8">
                            Harsh Makadiya is a System Architect and Product Designer focused on building high-trust digital infrastructure, intelligent platforms, and scalable engineering systems.
                        </p>
                    </motion.div>
                </header>

                <hr className="border-slate-100 mb-40" />

                {/* --- SECTION 2: WHAT I AM BUILDING --- */}
                <section className="mb-40 grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <SectionHeading>Current Focus</SectionHeading>
                    </div>
                    <div className="md:col-span-8">
                        <SectionTitle>Currently Building</SectionTitle>
                        <p className="text-lg text-slate-600 leading-relaxed font-light">
                            I am currently designing independent systems that merge cyber-physical platforms with scalable backend architecture.
                            My work explores the intersection of AI-integrated infrastructure and high-fidelity user interfaces,
                            ensuring that complex logic feels invisible to the end user.
                        </p>
                    </div>
                </section>

                {/* --- SECTION 3: FAVORITE DOMAINS (PRIMARY ENGINEERING DOMAINS) --- */}
                <section className="mb-48">
                    <SectionHeading>Primary Engineering Domains</SectionHeading>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <DomainCard icon={Globe} title="Core Web" desc="High-performance interface systems and component architectures." />
                        <DomainCard icon={Cpu} title="Backend" desc="Distributed, scalable compute layers and server-side logic." />
                        <DomainCard icon={Layers} title="System" desc="Reliable architecture design for complex data flows." />
                        <DomainCard icon={Zap} title="Emerging Technology" desc="Next-gen technology exploration and protocol implementation." />
                        <DomainCard icon={Command} title="Artificial Intelligence" desc="Intelligent automation, LLM integration, and adaptive models." />
                        <DomainCard icon={PenTool} title="Idea Design" desc="Translating abstract concepts into engineered products." />
                    </div>
                </section>

                {/* --- SECTION 4: ENGINEERING MOTIVATION --- */}
                <section className="mb-48 grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <SectionHeading>Motivation</SectionHeading>
                    </div>
                    <div className="md:col-span-8">
                        <SectionTitle>My Motivation</SectionTitle>
                        <blockquote className="text-xl md:text-2xl font-medium text-slate-900 leading-relaxed font-jakarta border-l-4 border-blue-600/20 pl-8 py-2">
                            "I build systems to solve meaningful problems — not just to ship software.
                            My work is driven by long-term thinking, infrastructure resilience, and the belief that
                            well-designed technology can quietly power the future."
                        </blockquote>
                    </div>
                </section>

                {/* --- SECTION 5: THINGS I LEARN (PRINCIPLES) --- */}
                <section className="mb-48">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <SectionHeading className="mb-0">Principles I've Learned</SectionHeading>
                        <span className="text-sm text-slate-400">Engineering Philosophy</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            { title: "Systems must scale", desc: "Before they succeed, they must be built to endure growth." },
                            { title: "Simplicity is hard", desc: "It is far easier to build complexity than to engineer elegance." },
                            { title: "Reliability earns trust", desc: "Uptime and consistency are the only metrics that truly matter." },
                            { title: "Invisible Architecture", desc: "Good design dissolves into the utility it provides." }
                        ].map((principle, i) => (
                            <div key={i} className="flex flex-col gap-4 group">
                                <span className="text-slate-300 font-mono text-sm tracking-widest">0{i + 1}</span>
                                <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{principle.title}</h4>
                                <p className="text-base text-slate-500 leading-relaxed">
                                    {principle.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- SECTION 6: EXPERIMENTAL & TOOLS --- */}
                <div className="grid md:grid-cols-2 gap-20 mb-48">
                    <section>
                        <SectionHeading>Experimental Builds</SectionHeading>
                        <p className="text-sm text-slate-500 mb-8 max-w-xs">A collection of self-initiated systems, prototypes, and technical explorations.</p>
                        <ul className="space-y-8">
                            {[
                                { name: "Neuralos", desc: "Web-based OS concept." },
                                { name: "Voxel Engine", desc: "Rust-based rendering test." },
                                { name: "Hyper-Index", desc: "AI semantic search tool." }
                            ].map((item, i) => (
                                <li key={i} className="group flex items-baseline justify-between border-b border-slate-100 pb-6 cursor-pointer hover:border-blue-600/30 transition-colors">
                                    <h4 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                                    <span className="text-sm text-slate-500 font-mono">{item.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section>
                        <SectionHeading>Personal Tools</SectionHeading>
                        <p className="text-sm text-slate-500 mb-8 max-w-xs">Utilities built to optimize my own workflow and throughput.</p>
                        <ul className="space-y-8">
                            {[
                                { name: "DevFlow", desc: "Internal CI/CD dashboard." },
                                { name: "TypeSafe", desc: "TS utility library." },
                                { name: "MetricStream", desc: "Lightweight analytics." }
                            ].map((item, i) => (
                                <li key={i} className="group flex items-baseline justify-between border-b border-slate-100 pb-6 cursor-pointer hover:border-blue-600/30 transition-colors">
                                    <h4 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                                    <span className="text-sm text-slate-500 font-mono">{item.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* --- SECTION 7: COGNITIVE PLAYGROUND --- */}
                <section className="mb-48">
                    <div className="mb-16">
                        <SectionHeading>Cognitive Playground</SectionHeading>
                        <p className="text-xl text-slate-500 font-light max-w-2xl">
                            Where curiosity drives technical exploration.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <SketchCanvas />
                        <MusicVisualizer />
                        <TravelMap />
                        <StoryWriting />
                    </div>
                </section>

                {/* --- SECTION 8: INTENT --- */}
                <section className="mb-48 grid md:grid-cols-12 gap-12 bg-[#F6F8FF] p-12 md:p-20 rounded-3xl">
                    <div className="md:col-span-5">
                        <h3 className="text-3xl font-bold text-slate-900 font-jakarta mb-6">The Intent Behind Every Project</h3>
                    </div>
                    <div className="md:col-span-7">
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light mb-8">
                            I often build projects without commercial pressure.
                            Not because they must monetize — but because they must <span className="font-semibold text-slate-900">teach</span>.
                        </p>
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light">
                            Free projects allow me to experiment, refine architecture, and push technical boundaries without constraint.
                        </p>
                    </div>
                </section>

                {/* --- SECTION 9: CONTACT --- */}
                <section id="contact" className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#0B1220] mb-6 font-jakarta">Start a Conversation</h2>
                        <p className="text-lg text-slate-500">Reach out for architecture reviews, collaboration, or high-level engineering strategy.</p>
                    </div>
                    <ConversationForm />
                </section>

            </div>
        </main>
    );
}
