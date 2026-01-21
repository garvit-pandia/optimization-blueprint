"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ContentOverlayProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
}

export function ContentOverlay({ title, subtitle, children }: ContentOverlayProps) {
    return (
        <div className="min-h-screen pt-24 pb-12">
            <Section>
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-neon-green hover:underline font-mono text-sm mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        BACK_TO_ROOT
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="border-b border-surface-border pb-6"
                    >
                        <h1 className="text-4xl md:text-6xl font-mono uppercase tracking-tighter text-white mb-2">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-neon-green font-mono text-lg">
                                {">"} {subtitle}
                            </p>
                        )}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="prose prose-invert prose-green max-w-none"
                >
                    {children}
                </motion.div>
            </Section>
        </div>
    );
}
