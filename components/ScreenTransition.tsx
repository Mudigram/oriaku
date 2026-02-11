"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface ScreenTransitionProps {
  children: ReactNode;
  step: number;
}

export default function ScreenTransition({ children, step }: ScreenTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 1.02 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center text-center"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
