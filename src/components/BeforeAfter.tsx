'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const cases = [
  {
    before: '/woman-s-lips-and-teeth-smile-close-up-2026-01-06-10-56-09-utc.jpg',
    after: '/a-closeup-shot-of-a-smiling-woman-showing-her-clea-2026-01-11-08-37-43-utc.jpg',
    treatment: 'Albire Dentară',
    description: 'Transformare completă a zâmbetului prin albire profesională'
  },
  {
    before: '/close-up-of-young-woman-s-mouth-2026-01-11-09-42-06-utc.jpg',
    after: '/exuding-radiance-captivating-close-up-of-a-woman-2026-01-06-11-00-32-utc.jpg',
    treatment: 'Implant Dentar',
    description: 'Restaurare completă a funcționalității și esteticii'
  },
  {
    before: '/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg',
    after: '/woman-holds-aligners-in-dentistry-while-sitting-in-2026-01-08-07-50-11-utc.jpg',
    treatment: 'Ortodonție',
    description: 'Aliniere perfectă cu aparate moderne invizibile'
  }
];

export default function BeforeAfter() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Rezultatele Noastre
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((case_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <motion.div
                  animate={{ x: hoveredIndex === index ? '-100%' : '0%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={case_.before}
                    alt="Before treatment"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    ÎNAINTE
                  </div>
                </motion.div>

                <motion.div
                  animate={{ x: hoveredIndex === index ? '0%' : '100%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={case_.after}
                    alt="After treatment"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-green-500/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    DUPĂ
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-playfair font-bold mb-2">{case_.treatment}</h3>
                    <p className="text-sm">{case_.description}</p>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                className="mt-4 text-center"
              >
                <h4 className="font-bold text-blue-900">{case_.treatment}</h4>
                <p className="text-gray-600 text-sm">{case_.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-700 mb-6">
            Aceste rezultate sunt posibile datorită echipelor noastre de specialiști și tehnologiilor de ultimă generație.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = 'tel:0770521804'}
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg animate-glow"
          >
            Vreau același rezultat!
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}