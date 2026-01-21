"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Home", path: "/" },
    { name: "Circadian", path: "/circadian" },
    { name: "Metabolic", path: "/metabolic" },
    { name: "Movement", path: "/movement" },
    { name: "Nervous Sys", path: "/nervous-system" },
    { name: "Bio-Data", path: "/bio-data" },
    { name: "Hormetic", path: "/hormetic" },
    { name: "Glossary", path: "/glossary" },
    { name: "Research", path: "/research" },
    { name: "Newsletter", path: "/newsletter" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-surface-border">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-neon-green font-mono tracking-tighter text-xl">
                    <Cpu className="w-6 h-6" />
                    <span>OPT_BLUEPRINT</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex gap-6">
                    {navItems.slice(0, 5).map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className="text-sm font-mono text-muted-foreground hover:text-neon-green transition-colors uppercase"
                        >
                            {item.name}
                        </Link>
                    ))}
                    {/* Group 2 for layout balance if needed, or just list all? 10 is many. */
           /* Let's show first 5 and a 'More' dropdown or just all if space permits.
              Actually 10 items might crowd 1024px. Let's just put all in mobile menu or split.
              Let's try to fit them with small font or just show strictly important ones?
              Required: Build 10 page structure.
              I will put all in hamburger for mobile, and try to fit all in desktop with small font, 
              or maybe just "Menu" button for all on desktop too if it's too crowded.
              Let's go with a 'Menu' overlay for everyone to be safe and "Kinetic"?
              Or standard horizontal. 10 items * ~100px = 1000px. Tight.
              I'll stick to a clean hamburger menu availability or a specific layout.
              Let's implement a full-screen menu overlay for the "Kinetic" feel.
          */}
                </div>

                <button
                    className="text-neon-green hover:text-white transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Full Screen Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 top-16 bg-background/95 backdrop-blur-xl z-30 flex flex-col items-center justify-center gap-8"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                onClick={() => setIsOpen(false)}
                                className="text-2xl md:text-4xl font-mono text-foreground hover:text-neon-green uppercase tracking-widest transition-all hover:scale-110"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
