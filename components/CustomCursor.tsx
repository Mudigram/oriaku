"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Sparkle {
    id: number;
    x: number;
    y: number;
    size: number;
}

export default function CustomCursor() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [sparkles, setSparkles] = useState<Sparkle[]>([]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            // Add a new sparkle occasionally
            if (Math.random() > 0.8) {
                const newSparkle: Sparkle = {
                    id: Date.now(),
                    x: e.clientX + (Math.random() * 20 - 10),
                    y: e.clientY + (Math.random() * 20 - 10),
                    size: Math.random() * 6 + 2,
                };
                setSparkles((prev) => [...prev.slice(-15), newSparkle]);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
            {/* Main Heart Cursor */}
            <motion.div
                className="absolute h-6 w-6 text-romantic-primary"
                animate={{
                    x: mousePos.x - 12,
                    y: mousePos.y - 12,
                }}
                transition={{ type: "spring", damping: 20, stiffness: 250, mass: 0.5 }}
            >
                <svg viewBox="0 0 24 24" fill="currentColor" className="drop-shadow-[0_0_8px_rgba(241,53,109,0.5)]">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            </motion.div>

            {/* Sparkle Trail */}
            <AnimatePresence>
                {sparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        initial={{ opacity: 1, scale: 0, rotate: 0 }}
                        animate={{ opacity: 0, scale: 1.5, rotate: 180, y: sparkle.y + 20 }}
                        exit={{ opacity: 0 }}
                        className="absolute rounded-full bg-romantic-rose-gold"
                        style={{
                            left: sparkle.x,
                            top: sparkle.y,
                            width: sparkle.size,
                            height: sparkle.size,
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
