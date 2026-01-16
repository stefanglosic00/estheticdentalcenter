'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Counter() {
  const [counts, setCounts] = useState({
    patients: 0,
    experience: 0,
    services: 0,
  });

  const targetCounts = {
    patients: 1000,
    experience: 15,
    services: 20,
  };

  useEffect(() => {
    const animateCount = (target: number, duration: number) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      return () => {
        start += increment;
        if (start >= target) return target;
        return Math.floor(start);
      };
    };

    const counters = {
      patients: animateCount(targetCounts.patients, 2000),
      experience: animateCount(targetCounts.experience, 2000),
      services: animateCount(targetCounts.services, 2000),
    };

    const interval = setInterval(() => {
      setCounts(prev => ({
        patients: counters.patients(),
        experience: counters.experience(),
        services: counters.services(),
      }));
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="text-4xl font-bold text-white mb-2">{counts.patients}+</div>
        <div className="text-white/80">Pacienți Mulțumiți</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center"
      >
        <div className="text-4xl font-bold text-white mb-2">{counts.experience}+</div>
        <div className="text-white/80">Ani de Experiență</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center"
      >
        <div className="text-4xl font-bold text-white mb-2">{counts.services}+</div>
        <div className="text-white/80">Servicii Oferite</div>
      </motion.div>
    </div>
  );
}