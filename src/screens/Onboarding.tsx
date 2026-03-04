import React from 'react';
import { motion } from 'motion/react';
import { Mic, Camera, ShieldCheck, ChevronRight, X, Info } from 'lucide-react';

export const Onboarding: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  return (
    <div className="flex flex-col h-full bg-background-dark text-slate-100 overflow-hidden">
      <header className="flex items-center p-4 justify-between">
        <X className="w-6 h-6 text-slate-400 cursor-pointer" />
        <h2 className="text-lg font-bold tracking-tight">LiveAid Setup</h2>
        <div className="w-6" />
      </header>

      <div className="flex w-full justify-center gap-3 py-5">
        <div className="h-2 w-2 rounded-full bg-primary" />
        <div className="h-2 w-8 rounded-full bg-primary" />
        <div className="h-2 w-2 rounded-full bg-navy-muted" />
      </div>

      <div className="px-6 pt-4 text-center">
        <h1 className="text-[28px] font-bold leading-tight mb-2">Empowering Your Safety</h1>
        <p className="text-slate-400 text-base">Let's get LiveAid ready to assist you in any emergency situation.</p>
      </div>

      <div className="flex-1 flex items-center overflow-x-auto snap-x snap-mandatory px-6 gap-4 py-8 no-scrollbar">
        <div className="flex flex-col gap-4 rounded-2xl bg-navy-muted p-6 min-w-[85vw] snap-center border border-white/5">
          <div className="w-full aspect-[4/3] bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
            <div className="relative">
              <Mic className="w-16 h-16 text-primary" />
              <Camera className="w-8 h-8 text-primary absolute -bottom-2 -right-2 bg-background-dark rounded-full p-1" />
            </div>
          </div>
          <div>
            <p className="text-lg font-bold">1. Voice & Camera</p>
            <p className="text-sm text-slate-400 mt-1">
              LiveAid needs microphone and camera access to provide real-time vision and audio crisis assistance.
            </p>
          </div>
          <button 
            onClick={onComplete}
            className="mt-2 w-full bg-primary text-background-dark font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <ShieldCheck className="w-5 h-5" />
            Grant Access
          </button>
        </div>
      </div>

      <div className="mt-auto px-6 pb-12 pt-4 flex flex-col gap-4">
        <button 
          onClick={onComplete}
          className="w-full bg-primary text-background-dark font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          Get Started
        </button>
        <p className="text-center text-[10px] text-slate-500 px-4 uppercase tracking-widest">
          By continuing, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};
