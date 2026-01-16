'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Maria Popescu',
    text: 'Experiența la Esthetic Dental Center a fost exceptională. Dr. Birta și echipa au făcut totul să mă simt confortabil.',
    image: '/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg'
  },
  {
    name: 'Ion Ionescu',
    text: 'Rezultatele implanturilor sunt incredibile. Recomand cu încredere clinica pentru toată familia.',
    image: '/exuding-radiance-captivating-close-up-of-a-woman-2026-01-06-11-00-32-utc.jpg'
  },
  {
    name: 'Ana Mihai',
    text: 'Primul control parodontal mi-a salvat dinții. Profesioniști adevărați și echipamente moderne.',
    image: '/close-up-of-young-woman-s-mouth-2026-01-11-09-42-06-utc.jpg'
  }
];

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Despre Noi
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 glass rounded-3xl p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-3xl font-playfair font-bold text-blue-900">Dr. Alexandra Birta</h3>
                <p className="text-lg text-gray-700">
                  Specializată în Protetică Dentară și Endodonție, Dr. Alexandra Birta aduce experiență și pasiune în fiecare tratament.
                </p>
                <div className="flex flex-wrap gap-2">
                  <div className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold">Protetică Dentară</div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">Endodonție</div>
                  <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">Îngrijire Familială</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-4 rounded-2xl">
                  <h4 className="font-bold mb-2">🎓 Studii</h4>
                  <p className="text-sm">Universitatea de Medicină și Farmacie Cluj-Napoca</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-4 rounded-2xl">
                  <h4 className="font-bold mb-2">🏆 Specializări</h4>
                  <p className="text-sm">Protetică Dentară Avansată, Endodonție Microscop</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-2xl">
                  <h4 className="font-bold mb-2">👥 Pacienți</h4>
                  <p className="text-sm">Mii de zâmbete transformate</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-2xl">
              <p className="text-lg text-gray-700 italic">
                "Primul control parodontal este esențial pentru sănătatea orală pe termen lung. Pacienții noștri apreciază abordarea noastră modernă și rezultatele de neuitat."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <Image
              src="/young-female-dentist-in-dental-office-dentist-at-2026-01-09-06-51-47-utc.jpg"
              alt="Dr. Alexandra Birta"
              width={400}
              height={500}
              className="rounded-3xl shadow-2xl animate-float w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-blue-900 p-4 rounded-2xl shadow-lg">
              <p className="font-bold">10+ ani</p>
              <p className="text-sm">Experiență</p>
            </div>
            <div className="absolute -top-6 -right-6 bg-teal-400 text-white p-4 rounded-2xl shadow-lg">
              <p className="font-bold">⭐⭐⭐⭐⭐</p>
              <p className="text-sm">Recenzii</p>
            </div>
          </motion.div>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-playfair font-bold text-center text-blue-900 mb-12"
        >
          Ce Spun Pacienții Noștri
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass rounded-3xl p-6 text-center"
            >
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={80}
                height={80}
                className="rounded-full mx-auto mb-4 border-4 border-teal-200"
              />
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <p className="font-bold text-blue-900">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}