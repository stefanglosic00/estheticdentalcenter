'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-playfair font-bold mb-4">Esthetic Dental Center</h3>
            <p className="text-blue-200 mb-4">
              Clinica dentară din centrul Clujului pentru întreaga familie. Transformăm zâmbete, redefinim experiențe.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://instagram.com/estheticdentalcenter.ro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-yellow-400 transition-colors"
              >
                📷
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://facebook.com/estheticdentalcenter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-blue-400 transition-colors"
              >
                📘
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://tiktok.com/@estheticdentalcenter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-pink-400 transition-colors"
              >
                🎵
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-4">Contact Rapid</h4>
            <div className="space-y-2">
              <p>📞 0770 521 804</p>
              <p>✉️ contact@estheticdentalcenter.ro</p>
              <p>📍 Str. Memorandumului nr. 8, Cluj-Napoca</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="text-xl font-bold mb-4">Program</h4>
            <div className="space-y-1 text-blue-200">
              <p>Luni - Vineri: 9:00 - 19:00</p>
              <p>Sâmbătă: 9:00 - 14:00</p>
              <p>Duminică: Închis</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-blue-800 pt-8 text-center"
        >
          <p className="text-blue-300 mb-4">
            Începe azi drumul spre zâmbetul perfect cu Esthetic Dental Center.
          </p>
          <p className="text-sm text-blue-400">
            © 2024 Esthetic Dental Center. Toate drepturile rezervate. CUI: 8646482
          </p>
        </motion.div>
      </div>
    </footer>
  );
}