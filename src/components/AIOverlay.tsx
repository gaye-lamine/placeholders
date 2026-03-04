import React from 'react';
import { motion } from 'motion/react';
import { AIDetection } from '../types';

interface Props {
  detections: AIDetection[];
}

export const AIOverlay: React.FC<Props> = ({ detections }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {detections.map((det) => (
        <motion.div
          key={det.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`absolute rounded-lg border-2 flex flex-col justify-start p-2 ${
            det.type === 'hazard' 
              ? 'border-hazard shadow-[0_0_15px_rgba(239,68,68,0.5)]' 
              : 'border-primary shadow-[0_0_15px_rgba(43,189,238,0.5)]'
          }`}
          style={{
            left: `${det.x}%`,
            top: `${det.y}%`,
            width: `${det.width}%`,
            height: `${det.height}%`,
          }}
        >
          <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded w-fit uppercase ${
            det.type === 'hazard' ? 'bg-hazard' : 'bg-primary'
          }`}>
            {det.label} {Math.round(det.confidence * 100)}%
          </span>
          
          {det.type === 'hazard' && (
            <div className="mt-auto flex items-center gap-1 text-hazard">
              <div className="w-1.5 h-1.5 bg-hazard rounded-full animate-pulse" />
              <span className="text-[8px] font-black uppercase">Critical Risk</span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
