"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [prevScroll, setPrevScroll] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    // Smart Scroll Logic
    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = prevScroll;
        if (latest > previous && latest > 150) {
            setHidden(true); // Hide on scroll down
        } else {
            setHidden(false); // Show on scroll up
        }
        setPrevScroll(latest);
    });

    // Mechanical Menu Icon Variants
    const topLineVariants = {
        closed: { rotate: 0, translateY: 0 },
        open: { rotate: 45, translateY: 6 }
    };
    const middleLineVariants = {
        closed: { scaleX: 1, opacity: 1 },
        open: { scaleX: 0, opacity: 0 } // Scale X to 0 for mechanical feel
    };
    const bottomLineVariants = {
        closed: { rotate: 0, translateY: 0 },
        open: { rotate: -45, translateY: -6 }
    };

    // Robust Closing Mechanics
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };

        if (menuOpen) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden"; // Lock scroll
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            {/* 
              Global Navbar 
              - Logo: Refined Engineering Aesthetic
              - Menu Trigger: Precise Control
            */}
            <motion.header
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-0 left-0 right-0 z-50 py-6 px-6 md:px-12 pointer-events-none"
            >
                <div className="flex items-start justify-between pointer-events-auto">
                    {/* Left: Brand Anchor */}
                    <div className="flex flex-col gap-1">
                        <Link href="/" className="group flex items-center gap-1">
                            {/* 
                                INFRASTRUCTURE BRAND POLISH
                                Font: General Sans / Gristela equivalent (Jakarta).
                                Weight: SemiBold (600).
                                Tracking: Tight (-0.02em).
                                Colors:
                                - Cyber: #5B6B7C (Intelligence Tone)
                                - Volt: #0A3D91 (Electrical Authority)
                            */}
                            <span className="text-2xl font-semibold tracking-[-0.02em] text-[#5B6B7C] font-jakarta">
                                CYBER<span className="text-[#0A3D91]">VOLT</span>
                            </span>
                        </Link>
                    </div>

                    {/* Right: Menu Trigger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="group flex items-center gap-3 z-[70] relative"
                    >
                        <span className="hidden md:block text-xs font-medium uppercase tracking-widest text-[#5B6B7C] group-hover:text-[#0A3D91] transition-colors">
                            {menuOpen ? "Close" : "Menu"}
                        </span>
                        <div className="w-10 h-10 rounded-full border border-[#5B6B7C]/20 flex items-center justify-center group-hover:scale-105 transition-transform bg-white/50 backdrop-blur-sm shadow-sm">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0B1220]">
                                <motion.line x1="4" y1="6" x2="20" y2="6" variants={topLineVariants} animate={menuOpen ? "open" : "closed"} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />
                                <motion.line x1="4" y1="12" x2="20" y2="12" variants={middleLineVariants} animate={menuOpen ? "open" : "closed"} transition={{ duration: 0.3 }} />
                                <motion.line x1="4" y1="18" x2="20" y2="18" variants={bottomLineVariants} animate={menuOpen ? "open" : "closed"} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />
                            </svg>
                        </div>
                    </button>
                </div>
            </motion.header>

            {/* 
               CYBER-GLASS SYSTEM PANEL
               - Base: Off-white glass (rgba 248, 250, 252, 0.72)
               - Blur: 14px
               - Border: Subtle infrastructure border
               - Tint: Faint blue gradient
            */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        {/* Dim Backdrop (Cinematic Focus) */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="fixed inset-0 z-[55] bg-[#0A0F1E]/18 backdrop-blur-[2px]"
                            onClick={() => setMenuOpen(false)}
                        />

                        {/* Glass Menu Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: -10 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="fixed inset-0 z-[60] flex flex-col m-4 md:m-6 rounded-2xl overflow-hidden shadow-2xl shadow-[#0A1428]/10 border border-[#0A1428]/5"
                            style={{
                                backgroundColor: "rgba(248, 250, 252, 0.92)", // Increased opacity slightly for legibility on active content
                                backdropFilter: "blur(20px)",
                                backgroundImage: "linear-gradient(180deg, rgba(210,225,245,0.18), rgba(255,255,255,0.35))"
                            }}
                        >
                            {/* Close Handler (Invisible Layer) */}
                            <div className="absolute inset-0 z-0 pointer-events-auto" onClick={() => setMenuOpen(false)} />

                            {/* Menu Header Area */}
                            <div className="flex items-center justify-between p-8 md:p-12 pointer-events-none relative z-10 opacity-60">
                                <div className="text-xs font-mono tracking-widest text-[#5B6B7C] uppercase">System Navigation</div>
                            </div>

                            {/* Menu Items */}
                            <div className="flex-1 flex flex-col justify-center px-8 md:px-24 relative z-10 pointer-events-none">
                                <nav className="flex flex-col gap-6 md:gap-8 pointer-events-auto">
                                    {[
                                        { name: "Global Operations", href: "/" },
                                        { name: "Product Ecosystem", href: "/products" },
                                        { name: "Intelligence Information", href: "/blog" },
                                        { name: "System Architecture", href: "/portfolio" },
                                        { name: "Initiate Connection", href: "/connect" }, // Renamed for darker tone
                                    ].map((item, i) => (
                                        <motion.div
                                            key={item.name}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.05 + i * 0.03, duration: 0.4, ease: "easeOut" }}
                                        >
                                            <Link
                                                href={item.href}
                                                onClick={() => setMenuOpen(false)}
                                                className="relative text-3xl md:text-5xl font-medium tracking-[0.01em] text-[#0B1220] hover:text-[#0A3D91] transition-colors duration-200 inline-flex items-center gap-4 group font-jakarta"
                                            >
                                                {item.name}
                                                {/* Micro Underline Indicator */}
                                                <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-[#0A3D91] opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-300 ease-out" />

                                                {item.href === "/connect" && (
                                                    <ArrowUpRight className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity duration-200 text-[#0A3D91]" />
                                                )}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </nav>
                            </div>

                            {/* Menu Footer */}
                            <div className="p-8 md:p-12 border-t border-[#0A1428]/5 flex flex-col md:flex-row gap-6 justify-between text-[#5B6B7C] text-sm relative z-10 pointer-events-none">
                                <div className="pointer-events-auto font-medium">
                                    © 2026 CYBERVOLT SYSTEMS.<br />
                                    <span className="text-xs opacity-70">Infrastructure Grade Design. California.</span>
                                </div>
                                <div className="flex gap-8 pointer-events-auto font-mono text-xs uppercase tracking-widest opacity-80">
                                    <a href="#" className="hover:text-[#0A3D91] transition-colors">X / Network</a>
                                    <a href="#" className="hover:text-[#0A3D91] transition-colors">LinkedIn</a>
                                    <a href="#" className="hover:text-[#0A3D91] transition-colors">GitHub</a>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
