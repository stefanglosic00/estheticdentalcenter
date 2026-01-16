'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function StickyNote() {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-20 right-4 z-40 bg-yellow-100 p-4 rounded-lg shadow-lg max-w-xs"
    >
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-blue-900 mb-2">Promoție Specială!</h3>
        <button
          onClick={handleClose}
          className="text-blue-900 hover:text-blue-700"
          aria-label="Close sticky note"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <p className="text-sm text-blue-800 mb-3">
        Beneficiază de o consultație gratuită și reducere de 15% la tratamentele de albire dentară!
      </p>
      <button
        onClick={() => window.location.href = 'tel:0770521804'}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
      >
        Programează-te acum
      </button>
    </motion.div>
  );
}