"use client";

import { motion, useMotionValue, useTransform, animate, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

interface TypewriterProps {
    text: string;
    delay?: number;
    className?: string;
    onComplete?: () => void;
}

export default function Typewriter({ text, delay = 0, className = "", onComplete }: TypewriterProps) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const displaySafeValue = useTransform(rounded, (latest) => text.slice(0, latest));
    const [displayText, setDisplayText] = useState("");
    const [isDone, setIsDone] = useState(false);

    useMotionValueEvent(displaySafeValue, "change", (latest) => {
        setDisplayText(latest);
    });

    useEffect(() => {
        const controls = animate(count, text.length, {
            type: "tween",
            duration: text.length * 0.05,
            delay: delay,
            ease: "linear",
            onComplete: () => {
                setIsDone(true);
                onComplete?.();
            },
        });
        return controls.stop;
    }, [text, delay, count, onComplete]);

    return (
        <motion.span className={className}>
            {displayText}
            {!isDone && (
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-[2px] h-[1em] bg-romantic-rose-gold ml-1 align-middle"
                />
            )}
        </motion.span>
    );
}
