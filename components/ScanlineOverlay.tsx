"use client";

import { useEffect, useState } from "react";

export function ScanlineOverlay() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-overlay opacity-20">
            <div className="absolute inset-0 scanline animate-scan" />
        </div>
    );
}
