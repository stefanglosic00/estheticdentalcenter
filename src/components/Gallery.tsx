'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const images = [
  '/a-closeup-shot-of-a-smiling-woman-showing-her-clea-2026-01-11-08-37-43-utc.jpg',
  '/a-sexy-hot-redhead-dentist-woman-taking-care-of-h-2026-01-07-01-18-20-utc.jpg',
  '/a-woman-at-an-appointment-with-a-professional-dent-2026-01-05-05-08-43-utc.jpg',
  '/close-up-of-young-woman-s-mouth-2026-01-11-09-42-06-utc.jpg',
  '/close-up-shot-of-glad-satisfied-woman-being-happy-2026-01-08-05-22-29-utc.jpg',
  '/exuding-radiance-captivating-close-up-of-a-woman-2026-01-06-11-00-32-utc.jpg',
  '/woman-holds-aligners-in-dentistry-while-sitting-in-2026-01-08-07-50-11-utc.jpg',
  '/woman-s-lips-and-teeth-smile-close-up-2026-01-06-10-56-09-utc.jpg'
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-playfair font-bold text-center text-blue-900 mb-16"
        >
          Galerie Foto
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[150px]">
          {images.map((image, index) => {
            const isLarge = index % 7 === 0; // Every 7th image is larger
            const isWide = index % 5 === 0; // Every 5th image is wider
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className={`relative cursor-pointer overflow-hidden rounded-3xl shadow-lg ${
                  isLarge ? 'md:col-span-2 md:row-span-2' : isWide ? 'md:col-span-2' : ''
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-2 left-2 text-white text-sm font-bold bg-black/50 px-2 py-1 rounded-full">
                  {index + 1}
                </div>
              </motion.div>
            );
          })}
        </div>

        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="relative max-w-4xl max-h-full"
            >
              <Image
                src={selectedImage}
                alt="Selected image"
                width={800}
                height={600}
                className="rounded-2xl"
              />
              <button
                className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-md text-white p-2 rounded-full hover:bg-opacity-30 transition-all"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}