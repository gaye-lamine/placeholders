import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const Waveform: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const [bars, setBars] = useState<number[]>(new Array(12).fill(10));

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.floor(Math.random() * 30) + 5));
    }, 100);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex items-center gap-1 h-10">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          animate={{ height: isActive ? height : 4 }}
          className="w-1 bg-primary rounded-full transition-all duration-100"
          style={{ opacity: (i + 1) / bars.length }}
        />
      ))}
    </div>
  );
};
