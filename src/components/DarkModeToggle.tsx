'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsDark(!isDark)}
      className="fixed top-4 right-4 z-50 bg-white dark:bg-blue-900 text-blue-900 dark:text-white p-3 rounded-full shadow-lg border border-gray-200 dark:border-blue-700"
    >
      {isDark ? '☀️' : '🌙'}
    </motion.button>
  );
}