"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
  const [petals, setPetals] = useState<{ id: number; x: number; y: number; size: number; duration: number; delay: number; rotate: number }[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 15 + 20,
      delay: Math.random() * 20,
      rotate: Math.random() * 360,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-romantic-bg">
      {/* Very soft, soothing radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(255,228,233,0.6)_0%,rgba(255,245,247,0)_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,228,233,0.4)_0%,rgba(255,245,247,0)_70%)]" />
      
      {/* Subtle falling petals - slowed down and more transparent */}
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute pointer-events-none"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ y: -50, rotate: p.rotate, opacity: 0 }}
          animate={{
            y: ["0vh", "110vh"],
            x: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`],
            rotate: p.rotate + 180,
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: p.duration * 1.5, // Even slower for soothing effect
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        >
          {/* Softer petal shape */}
          <div 
            className="w-full h-full bg-romantic-primary/5 blur-[0.5px]" 
            style={{ borderRadius: "60% 10% 60% 40%" }} 
          />
        </motion.div>
      ))}

      {/* Large, very soft blobs for atmosphere */}
      <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-romantic-soft/20 blur-[150px] rounded-full opacity-50" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-romantic-soft/20 blur-[150px] rounded-full opacity-50" />
    </div>
  );
}
