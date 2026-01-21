"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CyberButton } from "@/components/ui/CyberButton";

export function BreathworkTimer() {
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Hold ">("Inhale");
    const [timeLeft, setTimeLeft] = useState(4);

    useEffect(() => {
        if (!isActive) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev === 1) {
                    switch (phase) {
                        case "Inhale":
                            setPhase("Hold");
                            return 4;
                        case "Hold":
                            setPhase("Exhale");
                            return 4;
                        case "Exhale":
                            setPhase("Hold ");
                            return 4;
                        case "Hold ":
                            setPhase("Inhale");
                            return 4;
                    }
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isActive, phase]);

    const toggleTimer = () => {
        setIsActive(!isActive);
        if (!isActive) {
            setPhase("Inhale");
            setTimeLeft(4);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 border border-cyber-blue bg-cyber-blue/5 rounded-lg">
            <div className="relative w-64 h-64 flex items-center justify-center mb-8">
                <motion.div
                    animate={{
                        scale: phase === "Inhale" ? 1.5 : phase === "Exhale" ? 1 : 1, // Expand/Contract
                        rotate: phase === "Hold" ? 90 : phase === "Hold " ? 270 : 0, // Visual rotation on hold
                    }}
                    transition={{ duration: 4, ease: "linear" }}
                    className="w-32 h-32 border-4 border-cyber-blue rounded-full absolute"
                />
                <div className="text-4xl font-mono text-cyber-blue">{timeLeft}</div>
                <div className="absolute -bottom-8 text-cyber-blue font-bold tracking-widest uppercase">
                    {isActive ? phase : "Ready"}
                </div>
            </div>
            <CyberButton variant="secondary" onClick={toggleTimer}>
                {isActive ? "Stop Protocol" : "Start Box Breathing"}
            </CyberButton>
        </div>
    );
}
