'use client';

import { motion } from 'framer-motion';

export default function Location() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Locația Noastră
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-playfair font-bold text-blue-900 mb-4">Contactați-ne</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-teal-100 p-3 rounded-full">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <p className="font-bold text-blue-900">Telefon</p>
                    <p className="text-gray-700">0770 521 804</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-100 p-3 rounded-full">
                    <span className="text-2xl">✉️</span>
                  </div>
                  <div>
                    <p className="font-bold text-blue-900">Email</p>
                    <p className="text-gray-700">contact@estheticdentalcenter.ro</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <p className="font-bold text-blue-900">Adresă</p>
                    <p className="text-gray-700">Str. Memorandumului nr. 8, Cluj-Napoca</p>
                    <p className="text-sm text-gray-600">Lângă Piața Unirii, 2 minute până la Piața Muzeului</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <span className="text-2xl">🏢</span>
                  </div>
                  <div>
                    <p className="font-bold text-blue-900">CUI</p>
                    <p className="text-gray-700">8646482</p>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'tel:0770521804'}
                className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-3 px-6 rounded-full transition-all duration-300 shadow-lg animate-glow w-full"
              >
                Programează-te acum!
              </motion.button>
            </div>

            <div className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-6 rounded-3xl">
              <h4 className="text-xl font-bold mb-2">🚗 Parcare</h4>
              <p>Parcare gratuită disponibilă lângă clinică. Acces ușor din centrul orașului.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-2xl font-playfair font-bold text-blue-900 mb-4">Hartă</h3>
            <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-gray-600 font-semibold">Strada Memorandumului nr. 8</p>
                <p className="text-gray-500">Cluj-Napoca, România</p>
                <p className="text-sm text-gray-400 mt-2">Hartă interactivă Google Maps</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}