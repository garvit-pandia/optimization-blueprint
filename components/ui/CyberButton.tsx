"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface CyberButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "danger";
    children: React.ReactNode;
}

export const CyberButton = React.forwardRef<HTMLButtonElement, CyberButtonProps>(
    ({ className, variant = "primary", children, ...props }, ref) => {
        const variants = {
            primary: "border-neon-green text-neon-green hover:bg-neon-green/10",
            secondary: "border-cyber-blue text-cyber-blue hover:bg-cyber-blue/10",
            danger: "border-alert-red text-alert-red hover:bg-alert-red/10",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "px-6 py-2 border-2 uppercase font-mono tracking-wider transition-all duration-300 relative overflow-hidden group",
                    variants[variant],
                    className
                )}
                {...props}
            >
                <span className="relative z-10">{children}</span>
                <div className="absolute inset-0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-white/20 -skew-x-12" />
            </motion.button>
        );
    }
);

CyberButton.displayName = "CyberButton";
