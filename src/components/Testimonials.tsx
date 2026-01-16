'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Maria Popescu',
      text: 'Experiența mea la Esthetic Dental Center a fost excelentă! Echipa este foarte profesionistă și amabilă. Sunt foarte mulțumită de rezultatele tratamentului meu de albire dentară.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Andrei Ionescu',
      text: 'Am fost foarte impresionat de calitatea serviciilor și de atenția acordată fiecărui detaliu. Clinica este foarte modernă și curată. Recomand cu încredere!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Elena Georgescu',
      text: 'Sunt foarte mulțumită de serviciile oferite de Esthetic Dental Center. Echipa este foarte prietenoasă și profesionistă. Am primit tratamentul de care aveam nevoie și sunt foarte fericită cu rezultatele.',
      rating: 4,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-blue-900 mb-4">
            Ce spun pacienții noștri
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experiențele pacienților noștri sunt cea mai bună dovadă a calității serviciilor noastre.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={testimonials[currentTestimonial].id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-xl shadow-lg text-center"
          >
            <div className="flex justify-center mb-4">
              {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, index) => (
                <svg
                  key={index}
                  className="w-6 h-6 text-yellow-400 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            <p className="text-lg text-gray-700 mb-6 italic">
              "{testimonials[currentTestimonial].text}"
            </p>

            <div className="font-semibold text-blue-900">
              {testimonials[currentTestimonial].name}
            </div>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex justify-center mt-4 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}