import { motion } from "framer-motion";
import Link from "next/link";
import { CyberButton } from "@/components/ui/CyberButton";
import { Section } from "@/components/ui/Section";

export function Hero() {
    return (
        <Section className="pt-24 pb-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto text-center space-y-8"
            >
                <h1 className="text-5xl md:text-7xl font-mono tracking-tighter uppercase glitch-text">
                    The Optimization <br /> <span className="text-neon-green">Blueprint</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto border-l-2 border-neon-green pl-6 text-left">
                    {">"} SYSTEM INITIALIZED...
                    <br />
                    {">"} A definitive guide to modifying your biological hardware for peak performance.
                    <br />
                    {">"} Enter the optimization loop.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                    <Link href="/newsletter">
                        <CyberButton>Join Protocol</CyberButton>
                    </Link>
                    <Link href="/research">
                        <CyberButton variant="secondary">View Research</CyberButton>
                    </Link>
                </div>
            </motion.div>
        </Section>
    );
}
