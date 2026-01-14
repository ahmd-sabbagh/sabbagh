'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const stats = [
  { value: '02+', label: 'Years Experience' },
  { value: '15+', label: 'Projects Completed' },
  { value: 'Next.js', label: 'Main Focus' },
];

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="mb-4 block text-sm text-blue-500">
            {t('tag')}
          </span>

          <h2 className="mb-6 text-4xl font-bold leading-tight">
            {t('title')}
          </h2>

          <p className="max-w-md text-lg text-gray-400">
            {t('text')}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="text-3xl font-bold text-blue-500">
                {item.value}
              </div>
              <div className="mt-2 text-sm text-gray-400">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
