"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import AnimatedBackground from "@/components/AnimatedBackground";
import ChoiceButton from "@/components/ChoiceButton";
import ScreenTransition from "@/components/ScreenTransition";
import CustomCursor from "@/components/CustomCursor";
import LoveLetter from "@/components/LoveLetter";
import { Heart, Music, Volume2, VolumeX, Sparkles } from "lucide-react";

export default function Home() {
  const [step, setStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [choices, setChoices] = useState({
    dayStart: "",
    activity: "",
    mood: ""
  });
  const totalSteps = 7;

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const selectChoice = (key: string, value: string) => {
    setChoices(prev => ({ ...prev, [key]: value }));
    nextStep();
  };

  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 100) - window.innerWidth / 2;
    const y = Math.random() * (window.innerHeight - 100) - window.innerHeight / 2;
    setNoButtonPos({ x, y });
  };

  const handleYes = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F1356D", "#E19898", "#F7E7CE", "#ffffff"],
      shapes: ['circle', 'square'], // canvas-confetti doesn't have heart by default without extra setup, stick to circles for "bubbles"
    });
    nextStep();
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12 selection:bg-romantic-primary/10">
      <AnimatedBackground />
      <CustomCursor />

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />

      {/* Atmospheric Controls */}
      <div className="absolute top-10 left-10 z-50 flex gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-romantic-rose-gold/20 bg-white/40 text-romantic-rose-gold backdrop-blur-md transition-all hover:bg-white/60"
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      <div className="absolute top-10 right-10 z-50">
        <span className="text-xs font-bold tracking-[0.2em] text-romantic-rose-gold/60 uppercase">
          {step === 7 ? "COMPLETE" : `PHASE 0${step}`}
        </span>
      </div>

      <ScreenTransition step={step}>
        {/* SCREEN 1 - Gentle Entry */}
        {step === 1 && (
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h1 className="font-serif text-5xl md:text-6xl text-romantic-text italic leading-tight">
                Hey Bag of Rice
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-lg text-romantic-muted font-light tracking-wide"
              >
                I need your opinion on something.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3 }}
            >
              <ChoiceButton variant="primary" onClick={() => {
                nextStep();
                setIsPlaying(true);
              }}>
                Okay 😌
              </ChoiceButton>
            </motion.div>
          </div>
        )}

        {/* SCREEN 2 - Soft Personal Question */}
        {step === 2 && (
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-romantic-rose-gold uppercase tracking-[0.2em] text-xs font-bold">The Beginning</span>
              <h2 className="font-serif text-4xl italic text-romantic-text">
                "Let's start with <br /> something important..."
              </h2>
              <p className="text-xl text-romantic-muted italic">How does your perfect day begin?</p>
            </div>
            <div className="flex flex-col gap-4 items-center">
              <ChoiceButton onClick={() => selectChoice("dayStart", "Slow & Cozy")}>Slow & Cozy ☕</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("dayStart", "Slightly Adventurous")}>Slightly Adventurous 🌤</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("dayStart", "Sleep Forever")}>Sleep Forever 😴</ChoiceButton>
            </div>
          </div>
        )}

        {/* SCREEN 3 - Social Direction */}
        {step === 3 && (
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-romantic-rose-gold uppercase tracking-[0.2em] text-xs font-bold">Nice choice...</span>
              <h2 className="font-serif text-4xl italic text-romantic-text">
                "Now tell me..."
              </h2>
              <p className="text-xl text-romantic-muted italic">Which sounds better?</p>
            </div>
            <div className="flex flex-col gap-4 items-center">
              <ChoiceButton onClick={() => selectChoice("activity", "Going Out Somewhere")}>Going Out Somewhere ✨</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("activity", "Staying In Together")}>Staying In Together 🎬</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("activity", "A Bit of Both")}>A Bit of Both 😌</ChoiceButton>
            </div>
          </div>
        )}

        {/* SCREEN 4 - Mood */}
        {step === 4 && (
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-romantic-rose-gold uppercase tracking-[0.2em] text-xs font-bold">The Vibe</span>
              <h2 className="font-serif text-4xl italic text-romantic-text">
                "And the mood?"
              </h2>
            </div>
            <div className="flex flex-col gap-4 items-center">
              <ChoiceButton onClick={() => selectChoice("mood", "Soft & Calm")}>Soft & Calm 🤍</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("mood", "Playful & Fun")}>Playful & Fun 😊</ChoiceButton>
              <ChoiceButton onClick={() => selectChoice("mood", "Slightly Chaotic")}>Slightly Chaotic 😂</ChoiceButton>
            </div>
          </div>
        )}

        {/* SCREEN 5 - Transition */}
        {step === 5 && (
          <div className="space-y-8">


            <LoveLetter isOpen={step === 5}>
              <p className="text-xl text-romantic-text font-serif italic leading-relaxed pt-4">
                I think that would <br /> actually be a <br />
                <span className="text-romantic-primary font-bold">really nice day.</span>
              </p>
            </LoveLetter>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="pt-12"
            >
              <ChoiceButton variant="rose" onClick={nextStep}>Continue</ChoiceButton>
            </motion.div>
          </div>
        )}

        {/* SCREEN 6 - The Question */}
        {step === 6 && (
          <div className="space-y-14 relative w-full h-full flex flex-col items-center justify-center">
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-16 left-1/2 -translate-x-1/2"
              >
                <Heart size={60} className="text-romantic-rose-gold fill-romantic-rose-gold" />
              </motion.div>
              <h2 className="font-serif text-5xl md:text-6xl italic text-romantic-text leading-tight pt-8">
                So I was thinking...
              </h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-2xl text-romantic-primary-dark font-serif italic mt-6"
              >
                Would you be my Valentine?
              </motion.p>
              <div className="h-px w-20 bg-romantic-rose-gold/30 mx-auto mt-12" />
            </div>
            <div className="flex flex-col gap-4 items-center">
              <ChoiceButton variant="primary" onClick={handleYes}>
                Yes 💖
              </ChoiceButton>
              <ChoiceButton variant="secondary" onClick={handleYes}>
                Of course 😌
              </ChoiceButton>

              {/* Mischievous No Button */}
              <motion.div
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute z-50 pt-32"
              >
                <ChoiceButton
                  onMouseEnter={moveButton}
                  onClick={moveButton}
                  className="bg-romantic-rose-gold/20 text-romantic-muted border-romantic-rose-gold/30 text-xs py-2 px-6 min-w-[100px] hover:bg-romantic-rose-gold/30 transition-colors"
                >
                  No
                </ChoiceButton>
              </motion.div>
            </div>
          </div>
        )}

        {/* SCREEN 7 - Final */}
        {step === 7 && (
          <div className="space-y-12">
            <div className="flex justify-center relative">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10 }}
              >
                <Heart size={80} className="text-romantic-primary fill-romantic-primary drop-shadow-[0_0_15px_rgba(241,53,109,0.3)]" />
              </motion.div>
              <motion.div

              />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-4xl leading-tight text-romantic-text max-w-sm mx-auto">
                I had a feeling <br />
                <span className="italic text-romantic-primary">you'd say that 😊</span>
              </h2>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/40 max-w-xs mx-auto shadow-sm"
              >
                <p className="text-romantic-muted text-sm uppercase tracking-widest font-bold mb-2">Our Plan</p>
                <p className="text-romantic-text font-serif italic">
                  A {choices.mood.toLowerCase()} day starting {choices.dayStart.toLowerCase()}, {choices.activity.toLowerCase()}...
                </p>
              </motion.div>
              <p className="text-xl text-romantic-primary-dark font-light tracking-wide">Prepare for a very nice Valentine.</p>
            </div>
            <div className="flex flex-col items-center gap-8 pt-8">
              <button
                onClick={() => setStep(1)}
                className="group flex flex-col items-center gap-2"
              >
                <div className="h-px w-0 bg-romantic-rose-gold transition-all duration-300 group-hover:w-12" />
                <span className="text-romantic-rose-gold font-bold tracking-[0.3em] text-xs uppercase">RESTART</span>
                <div className="h-px w-0 bg-romantic-rose-gold transition-all duration-300 group-hover:w-12" />
              </button>
            </div>
          </div>
        )}
      </ScreenTransition>

      {/* Progress Indicator */}
      {step < 7 && (
        <div className="absolute bottom-12 flex items-center gap-3">
          {Array.from({ length: totalSteps - 1 }).map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                width: i + 1 === step ? 40 : 8,
                backgroundColor: i + 1 === step ? "#E19898" : "rgba(225, 152, 152, 0.2)"
              }}
              className="h-1.5 rounded-full"
            />
          ))}
        </div>
      )}
    </main>
  );
}
