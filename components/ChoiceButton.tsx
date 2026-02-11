"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ChoiceButtonProps {
  children: ReactNode;
  onClick?: () => void;
  onMouseEnter?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "rose";
  className?: string;
}

export default function ChoiceButton({
  children,
  onClick,
  onMouseEnter,
  variant = "secondary",
  className = ""
}: ChoiceButtonProps) {
  const variants = {
    primary: "bg-romantic-primary text-white hover:bg-romantic-primary-dark romantic-glow",
    secondary: "bg-white/40 backdrop-blur-md text-romantic-text border border-white/20 hover:bg-white/60 hover:border-romantic-rose-gold",
    ghost: "bg-transparent text-romantic-primary hover:bg-romantic-soft",
    rose: "bg-romantic-rose-gold/10 text-romantic-rose-gold border border-romantic-rose-gold/30 hover:bg-romantic-rose-gold/20"
  };

  const variantClass = variants[variant] || variants.secondary;

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`flex min-w-[280px] items-center justify-center rounded-full border border-romantic-primary/30 px-8 py-5 text-lg font-semibold shadow-sm backdrop-blur-sm transition-all focus:outline-hidden ${variantClass} ${className}`}
    >
      {children}
    </motion.button>
  );
}
