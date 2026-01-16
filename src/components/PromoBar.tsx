'use client';

import { motion } from 'framer-motion';

export default function PromoBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-[100] bg-[#F2B94B] text-[#1F2933] text-sm py-2 px-4"
      style={{ height: 'var(--promo-bar-height, 40px)', paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-between h-full max-w-7xl mx-auto border-b border-[#1F2933]/20">
        {/* Desktop/Tablet View */}
        <div className="hidden md:flex items-center space-x-4 w-full">
          <span>Concept demo</span>
          <span>•</span>
          <span>Conținut orientativ</span>
          <span>•</span>
          <span>Dezvoltat de sky.ro</span>
          <span>•</span>
          <a href="mailto:dan.trifan@sky.ro" className="hover:underline">
            dan.trifan@sky.ro
          </a>
          <span>•</span>
          <a href="tel:+40720088880" className="hover:underline">
            +4 0720 088 880
          </a>
          <div className="ml-auto">
            <a
              href="#"
              className="bg-[#2F80ED] text-white px-4 py-1 rounded hover:bg-[#1F6EDC] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Mobile View */}
        <div className="flex md:hidden items-center justify-between w-full">
          <div className="flex-1 truncate">
            <span>Concept demo</span>
          </div>
          <div className="flex-1 text-center px-2 whitespace-nowrap">
            <span>Dezvoltat de sky.ro</span>
          </div>
          <div className="flex-1 text-right">
            <a href="tel:+40720088880" className="hover:underline">
              +4 0720 088 880
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}