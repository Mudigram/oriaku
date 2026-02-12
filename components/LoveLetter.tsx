"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LoveLetterProps {
    children: ReactNode;
    isOpen: boolean;
}

export default function LoveLetter({ children, isOpen }: LoveLetterProps) {
    return (
        <div className="relative mx-auto mt-12 max-w-md perspective-[1000px] pt-8">
            {/* Envelope Back */}
            <div className="relative h-64 w-80 bg-[#f8d7da] rounded-b-lg shadow-xl mx-auto border border-white/20">
                {/* Paper Content */}
                <motion.div
                    initial={{ y: 0, scale: 0.9, opacity: 0 }}
                    animate={isOpen ? { y: -100, scale: 1, opacity: 1 } : { y: 0, scale: 0.9, opacity: 0 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-x-4 top-0 bg-white p-6 shadow-2xl rounded-sm border border-romantic-soft min-h-[220px] flex flex-col items-center justify-center text-center z-10"
                >
                    <div className="absolute top-2 left-4 opacity-10">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-romantic-primary"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                    </div>
                    {children}
                    <div className="mt-2 text-romantic-rose-gold font-serif italic text-md border-t border-romantic-soft pt-2 w-full">
                        With love, Mudi
                    </div>
                </motion.div>

                {/* Envelope Front Left */}
                <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[#fce4e6] rounded-bl-lg clip-path-envelope-left z-20 border-r border-white/10" style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }} />
                {/* Envelope Front Right */}
                <div className="absolute bottom-0 right-0 w-1/2 h-full bg-[#fce4e6] rounded-br-lg clip-path-envelope-right z-20 border-l border-white/10" style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }} />
                {/* Envelope Front Bottom */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#f8d7da] rounded-b-lg z-30" style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }} />

                {/* Envelope Flap */}
                <motion.div
                    animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 40 }}
                    transition={{ duration: 0.6 }}
                    className="absolute top-0 left-0 w-full h-1/2 bg-[#efb3b9] origin-top rounded-t-lg shadow-inner"
                    style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                />
            </div>
        </div>
    );
}
