'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    title: 'Implantologie',
    description: 'Soluții moderne de implant dentar pentru un zâmbet complet și durabil. Folosim cele mai avansate tehnologii pentru rezultate naturale.',
    icon: '🦷',
    image: '/dental-tools-medical-equipment-2026-01-07-01-00-49-utc.jpg'
  },
  {
    title: 'Parodontologie',
    description: 'Îngrijire specializată pentru sănătatea gingiilor și a țesuturilor de susținere. Prevenim și tratăm afecțiunile parodontale.',
    icon: '🩺',
    image: '/in-a-modern-medical-center-dentistry-checks-the-r-2026-01-05-05-35-48-utc.jpg'
  },
  {
    title: 'Estetică Dentară',
    description: 'Proceduri estetice pentru un zâmbet strălucitor și armonios. Albire, fațete, coroane și alte tratamente cosmetice.',
    icon: '✨',
    image: '/Young-Beautiful-Woman-Smile-After-Dental-Whitening-4K-2025-12-17-09-15-56-Utc.mp4'
  },
  {
    title: 'Protetică Dentară',
    description: 'Restaurări protetice de înaltă calitate pentru funcționalitate și estetică. Proteze fixe și mobile personalizate.',
    icon: '🔧',
    image: '/detail-of-a-dental-tools-attached-to-a-dental-chai-2026-01-09-11-06-26-utc.jpg'
  },
  {
    title: 'Endodonție',
    description: 'Tratament de canal pentru salvarea dinților afectați. Proceduri precise și confortabile pentru pacienți.',
    icon: '⚡',
    image: '/Woman-At-Dental-Chair-In-Dental-Clinic-Dental-Extr-4K-2025-12-17-06-16-53-Utc.mp4'
  },
  {
    title: 'Chirurgie Dento-Alveolară',
    description: 'Intervenții chirurgicale pentru sănătatea orală complexă. Extracții, chirurgie orală și implanturi.',
    icon: '🏥',
    image: '/female-dentist-with-assistant-working-in-dental-cl-2026-01-07-07-00-33-utc.jpg'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Serviciile Noastre
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]">
          {services.map((service, index) => {
            const isLarge = index === 0 || index === 3; // Make some cards larger for bento effect
            const isWide = index === 1 || index === 4;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, rotateY: 5 }}
                className={`glass rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                  isLarge ? 'md:col-span-2 md:row-span-2' : isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div className={`relative mb-4 rounded-2xl overflow-hidden ${isLarge ? 'h-64' : 'h-32'}`}>
                  {service.image.endsWith('.mp4') ? (
                    <video
                      autoPlay
                      muted
                      loop
                      className="w-full h-full object-cover"
                    >
                      <source src={service.image} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-2 left-2 text-2xl md:text-4xl">{service.icon}</div>
                </div>

                <h3 className={`font-playfair font-bold text-blue-900 mb-2 ${isLarge ? 'text-2xl' : 'text-lg'}`}>{service.title}</h3>
                <p className={`text-gray-700 mb-4 ${isLarge ? 'text-base' : 'text-sm'}`}>{service.description}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300 text-sm"
                >
                  Află mai mult
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}