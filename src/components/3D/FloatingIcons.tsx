'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const icons = ['🦷', '✨', '🏥', '🩺', '🌟', '💎', '🔧', '⚡'];

export default function FloatingIcons() {
  const [positions, setPositions] = useState<{x: number, y: number, icon: string, size: number}[]>([]);

  useEffect(() => {
    const newPositions = Array(15).fill(0).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      icon: icons[Math.floor(Math.random() * icons.length)],
      size: Math.random() * 0.5 + 0.5
    }));
    setPositions(newPositions);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {positions.map((pos, index) => (
        <motion.div
          key={index}
          initial={{ x: `${pos.x}vw`, y: `${pos.y}vh`, opacity: 0 }}
          animate={{ 
            y: `${pos.y - 20}vh`,
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute text-2xl md:text-4xl"
          style={{ fontSize: `${pos.size * 2}rem` }}
        >
          {pos.icon}
        </motion.div>
      ))}
    </div>
  );
}