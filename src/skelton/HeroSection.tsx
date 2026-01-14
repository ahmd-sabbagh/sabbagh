'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold md:text-6xl"
      >
        Ahmed Elsabbagh
      </motion.h1>

      <p className="mt-4 max-w-xl text-gray-400">
        Frontend Developer specialized in Next.js & TypeScript
      </p>
    </section>
  );
}
