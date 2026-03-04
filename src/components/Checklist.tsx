import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { ChecklistItem, Urgency } from '../types';

interface Props {
  items: ChecklistItem[];
}

export const Checklist: React.FC<Props> = ({ items }) => {
  return (
    <div className="flex flex-col gap-2 w-full max-w-[240px]">
      <div className="bg-primary/20 p-2 rounded-t-xl border-x border-t border-white/10">
        <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Guidance Checklist</p>
      </div>
      <div className="bg-background-dark/90 backdrop-blur-md border border-white/10 rounded-b-xl p-2 space-y-1">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`flex items-start gap-2 p-2 rounded-lg border transition-colors ${
                item.completed 
                  ? 'opacity-50 border-transparent' 
                  : item.urgency === Urgency.CRITICAL 
                    ? 'bg-hazard/10 border-hazard/30' 
                    : 'bg-primary/10 border-primary/30'
              }`}
            >
              {item.completed ? (
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              ) : item.urgency === Urgency.CRITICAL ? (
                <AlertCircle className="w-4 h-4 text-hazard shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              )}
              <p className={`text-[11px] font-medium leading-tight ${item.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
