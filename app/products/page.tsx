"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProductsSection from "@/components/sections/Products"; // Reuse the component or build a detailed list

export default function ProductsPage() {
    return (
        <main className="bg-white min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-24 text-center max-w-3xl mx-auto"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 font-jakarta">
                        Our Products
                    </h1>
                    <p className="text-xl text-slate-500 font-light">
                        A catalog of our deployed architectures and open-source contributions.
                    </p>
                </motion.div>

                {/* Reusing the section for now, but in reality this would be a full grid */}
                <ProductsSection />
            </div>
        </main>
    );
}
