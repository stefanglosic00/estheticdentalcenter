'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Counter from './Counter';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-600 to-blue-900">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600/90 to-blue-900/90" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-4 max-w-7xl mx-auto w-full">
        <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 leading-tight text-white"
          >
            Transformăm zâmbete,
            <span className="block text-white/90">redefinim experiențe</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl mb-8 max-w-2xl text-white/90 leading-relaxed"
          >
            Clinica dentară din centrul Clujului, specializată în parodontologie, chirurgie dento-alveolară și estetică dentară, pentru întreaga ta familie.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = 'tel:0770521804'}
              className="bg-white text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Programează consultație
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 border border-white/20"
            >
              Vezi servicii
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-8 flex gap-4 justify-center lg:justify-start"
          >
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
              <p className="text-sm text-white/80">⭐ 4.9/5 Recenzii</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
              <p className="text-sm text-white/80">👥 1000+ Pacienți</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-12"
          >
            <Counter />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, type: 'spring' }}
          className="lg:w-1/2 relative flex justify-center"
        >
          <div className="relative w-[500px] h-[500px]">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-4 bg-gradient-to-br from-white to-gray-100 rounded-full shadow-3xl flex items-center justify-center cursor-pointer"
            >
              <Image
                src="/a-closeup-shot-of-a-smiling-woman-showing-her-clea-2026-01-11-08-37-43-utc.jpg"
                alt="Perfect smile"
                width={450}
                height={450}
                className="rounded-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-2xl text-white/50"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}