import React from 'react';
import { motion } from 'motion/react';
import { Play, History, BookOpen, Settings as SettingsIcon, MapPin, CheckCircle2, Video } from 'lucide-react';

export const Home: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-background-dark to-[#0a1418] text-slate-100 overflow-hidden">
      <header className="flex items-center p-6 justify-between mt-4">
        <div className="size-10 flex items-center justify-center rounded-full bg-slate-800/50">
          <span className="material-symbols-outlined">menu</span>
        </div>
        <h2 className="text-lg font-bold tracking-tight">LiveAid</h2>
        <div className="size-10" />
      </header>

      <div className="flex gap-2 p-4 justify-center flex-wrap">
        <div className="flex h-9 items-center gap-x-2 rounded-full bg-slate-800/40 px-4 border border-slate-700/30">
          <CheckCircle2 className="w-4 h-4 text-success" />
          <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">System Ready</p>
        </div>
        <div className="flex h-9 items-center gap-x-2 rounded-full bg-slate-800/40 px-4 border border-slate-700/30">
          <Video className="w-4 h-4 text-success" />
          <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Camera OK</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="mb-12">
          <div className="flex gap-4 items-baseline justify-center">
            <div className="flex flex-col items-center">
              <span className="text-6xl font-bold tracking-tighter">12</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-2">Hours</span>
            </div>
            <span className="text-4xl font-bold text-slate-600 mb-6">:</span>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-bold tracking-tighter">45</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-2">Minutes</span>
            </div>
            <span className="text-4xl font-bold text-slate-600 mb-6">:</span>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-bold text-primary tracking-tighter">08</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-2">Seconds</span>
            </div>
          </div>
          <h1 className="text-slate-400 text-sm font-medium tracking-[0.3em] uppercase mt-8">Standing By</h1>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-125 opacity-50 animate-pulse" />
          <button 
            onClick={onStart}
            className="relative flex flex-col items-center justify-center size-60 rounded-full bg-primary text-background-dark shadow-2xl border-8 border-background-dark/20 transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-12 h-12 mb-2 fill-current" />
            <span className="text-lg font-black uppercase tracking-tight px-6 leading-tight">
              Start Emergency<br/>Session
            </span>
          </button>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-slate-300">San Francisco, CA</span>
            </div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Current Location</span>
          </div>
          <div className="h-24 w-full rounded-xl bg-slate-700/50 relative overflow-hidden">
            <img 
              src="https://picsum.photos/seed/map/400/100?grayscale" 
              className="w-full h-full object-cover opacity-40"
              alt="Map"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-4 bg-primary rounded-full ring-8 ring-primary/20 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <nav className="flex gap-2 border-t border-slate-800 bg-background-dark/80 backdrop-blur-md px-4 pb-10 pt-3">
        <button className="flex-1 flex flex-col items-center gap-1 text-primary">
          <Play className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">History</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Guides</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <SettingsIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Settings</span>
        </button>
      </nav>
    </div>
  );
};
