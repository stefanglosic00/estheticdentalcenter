'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const faqs = [
  {
    question: 'Ce este primul control parodontal și de ce este important?',
    answer: 'Primul control parodontal este o evaluare completă a sănătății gingiilor și țesuturilor de susținere. Este esențial pentru prevenirea afecțiunilor parodontale și pentru menținerea sănătății orale pe termen lung.'
  },
  {
    question: 'Cât durează o procedură de implant dentar?',
    answer: 'Procedura de implant dentar poate dura între 3-6 luni, inclusiv perioada de vindecare. Folosim cele mai moderne tehnici pentru a minimiza timpul de recuperare.'
  },
  {
    question: 'Sunt tratamentele dureroase?',
    answer: 'Utilizăm anestezii locale moderne și tehnici minim-invazive pentru a asigura confortul maxim al pacienților. Majoritatea procedurilor sunt nedureroase.'
  },
  {
    question: 'Acceptați asigurări de sănătate?',
    answer: 'Acceptăm majoritatea asigurărilor de sănătate din România. Vă rugăm să ne contactați pentru detalii specifice despre acoperirea dumneavoastră.'
  },
  {
    question: 'Ce vârste tratați?',
    answer: 'Tratăm pacienți de toate vârstele, de la copii până la adulți în vârstă. Oferim îngrijire specializată pentru întreaga familie.'
  },
  {
    question: 'Cum pot programa o consultație?',
    answer: 'Puteți programa o consultație sunând la 0770 521 804 sau trimițând un email la contact@estheticdentalcenter.ro. Răspundem rapid tuturor solicitărilor.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Întrebări Frecvente
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/50 transition-colors"
                whileHover={{ scale: 1.01 }}
              >
                <h3 className="text-lg font-bold text-blue-900 pr-4">{faq.question}</h3>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl text-teal-600 flex-shrink-0"
                >
                  ▼
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}