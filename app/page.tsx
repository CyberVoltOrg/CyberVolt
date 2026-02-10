"use client";

import { motion } from "framer-motion";
// import EntryLoader from "@/components/EntryLoader"; // Deleted
import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import Products from "@/components/sections/Products";
import Founder from "@/components/sections/Founder";
import Contact from "@/components/sections/Contact";
import BlogPreview from "@/components/sections/BlogPreview";

export default function Home() {
    return (
        <main className="bg-white min-h-screen">
            <Hero />
            <Vision />
            <Products />
            <Founder />
            <Contact />
            <BlogPreview />
        </main>
    );
}
