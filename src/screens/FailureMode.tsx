import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Phone, WifiOff, CameraOff, ChevronRight, HelpCircle, X } from 'lucide-react';

export const FailureMode: React.FC<{ onRetry: () => void }> = ({ onRetry }) => {
  return (
    <div className="flex flex-col h-full bg-background-dark text-slate-100">
      <header className="flex items-center justify-between px-4 py-4">
        <button className="p-2 text-slate-400">
          <X className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold tracking-tight">LiveAid</h1>
        <button className="p-2 text-slate-400">
          <HelpCircle className="w-6 h-6" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pb-20 flex flex-col items-center">
        <div className="pt-12 pb-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-hazard/10 text-hazard mb-6">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold">System Unavailable</h2>
          <p className="mt-2 text-slate-400 max-w-[280px] mx-auto">
            AI features are disabled due to restricted access or connection issues.
          </p>
        </div>

        <div className="w-full space-y-3 mt-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-hazard/10 border border-hazard/20">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-hazard/20 text-hazard">
              <CameraOff className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-hazard">Camera Blocked</p>
              <p className="text-sm text-hazard/80">Enable permissions to use visual analysis.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-hazard" />
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-amber-500/20 text-amber-500">
              <WifiOff className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-amber-500">Connection Lost</p>
              <p className="text-sm text-amber-500/80">Switching to static offline mode.</p>
            </div>
          </div>
        </div>

        <button className="w-full mt-8 py-4 bg-hazard hover:bg-hazard/90 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-hazard/20 transition-transform active:scale-95">
          <Phone className="w-6 h-6" />
          Call Emergency Services
        </button>

        <div className="mt-12 w-full">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 px-1">Critical Offline Guide</h3>
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <h4 className="font-bold flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined">medical_services</span>
                Basic First Aid
              </h4>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Check for breathing. If absent, begin CPR: Push hard and fast in the center of the chest. 100-120 bpm.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
