import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MicOff, 
  Flashlight, 
  ZoomIn, 
  Camera as CameraIcon, 
  PhoneCall, 
  MapPin,
  Activity,
  History,
  Settings as SettingsIcon,
  Video
} from 'lucide-react';
import { Checklist } from '../components/Checklist';
import { AIOverlay } from '../components/AIOverlay';
import { Waveform } from '../components/Waveform';
import { ChecklistItem, AIDetection, Urgency } from '../types';

export const LiveSession: React.FC<{ onEnd: () => void }> = ({ onEnd }) => {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: '1', text: 'Assess scene safety', completed: true, urgency: Urgency.INFO },
    { id: '2', text: "Check victim's airway and breathing", completed: false, urgency: Urgency.CRITICAL },
    { id: '3', text: 'Apply direct pressure', completed: false, urgency: Urgency.INFO },
  ]);

  const [detections, setDetections] = useState<AIDetection[]>([
    { id: 'd1', label: 'Vehicle Impact', confidence: 0.85, type: 'hazard', x: 25, y: 30, width: 40, height: 50 },
    { id: 'd2', label: 'Person', confidence: 0.72, type: 'person', x: 60, y: 65, width: 20, height: 25 },
  ]);

  const [isListening, setIsListening] = useState(true);

  return (
    <div className="relative h-full w-full bg-background-dark overflow-hidden flex flex-col">
      {/* Mock Camera Feed Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/emergency/1080/1920?blur=2" 
          className="w-full h-full object-cover opacity-60"
          alt="Emergency scene"
          referrerPolicy="no-referrer"
        />
        <AIOverlay detections={detections} />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center bg-background-dark/60 backdrop-blur-md p-4 justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-hazard/20 text-hazard">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-white text-lg font-bold leading-tight">LiveAid Active</h2>
            <p className="text-xs text-primary font-medium">Incident ID: #882-Alpha</p>
          </div>
        </div>
        <button className="bg-hazard text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-hazard/20">
          <PhoneCall className="w-4 h-4" /> 911
        </button>
      </div>

      {/* Main UI Overlay */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-4">
        <div className="flex justify-between items-start">
          {/* Stats Panel */}
          <div className="flex flex-col gap-3 w-40">
            <div className="glass-panel p-3 rounded-xl space-y-3">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Perception AI</p>
              <div className="space-y-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Scene Stability</span>
                    <span className="text-success">98%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-success w-[98%]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Vital Detection</span>
                    <span className="text-primary">72%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[72%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-panel p-2 rounded-xl flex items-center gap-2 text-primary">
              <MapPin className="w-3 h-3" />
              <span className="text-[10px] font-medium">Market St & 5th, SF</span>
            </div>
          </div>

          {/* Checklist */}
          <Checklist items={items} />
        </div>

        {/* Interaction Controls */}
        <div className="space-y-4">
          <div className="flex justify-center gap-6">
            <button className="size-12 rounded-full glass-panel flex items-center justify-center text-white">
              <Flashlight className="w-6 h-6" />
            </button>
            <button className="size-16 rounded-full bg-primary text-background-dark shadow-xl shadow-primary/40 ring-4 ring-primary/20 flex items-center justify-center">
              <CameraIcon className="w-8 h-8" />
            </button>
            <button className="size-12 rounded-full glass-panel flex items-center justify-center text-white">
              <ZoomIn className="w-6 h-6" />
            </button>
          </div>

          {/* Voice Bar */}
          <div className="glass-panel p-4 rounded-2xl shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Waveform isActive={isListening} />
                <div className="bg-white/5 rounded-lg p-3 mt-2">
                  <p className="text-sm text-slate-300 italic leading-snug">
                    "I've checked, the breathing is shallow but present. What should I do about the bleeding?"
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsListening(!isListening)}
                className="flex flex-col items-center gap-1"
              >
                <div className={`size-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${isListening ? 'bg-hazard shadow-hazard/40 ring-4 ring-hazard/20' : 'bg-slate-700'}`}>
                  <MicOff className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-hazard uppercase">Interrupt</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="relative z-10 flex gap-2 border-t border-white/10 bg-background-dark/95 px-4 pb-8 pt-2">
        <button className="flex-1 flex flex-col items-center gap-1 text-primary">
          <Video className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Live Feed</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <Activity className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Analysis</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">History</span>
        </button>
        <button className="flex-1 flex flex-col items-center gap-1 text-slate-500">
          <SettingsIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Settings</span>
        </button>
      </div>
    </div>
  );
};
