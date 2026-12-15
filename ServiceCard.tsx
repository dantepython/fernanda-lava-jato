'use client';

import { motion } from 'framer-motion';
import { Button } from './Button';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  price?: string;
  duration?: string;
  popular?: boolean;
  ctaText?: string;
  onCtaClick?: () => void;
  delay?: number;
}

export function ServiceCard({
  title,
  description,
  icon,
  features,
  price,
  duration,
  popular = false,
  ctaText = 'Agendar',
  onCtaClick,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`
        relative group bg-white dark:bg-gray-900 rounded-2xl p-8
        border border-gray-100 dark:border-gray-800
        shadow-lg shadow-gray-900/5 dark:shadow-black/20
        hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/20
        transition-all duration-500 ease-out
        ${popular ? 'ring-2 ring-primary-500/50 border-primary-500/50' : ''}
      `}
    >
      {/* Popular Badge */}
      {popular && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, type: 'spring', stiffness: 200, damping: 20 }}
          className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-primary-500/30"
        >
          Mais Popular
        </motion.span>
      )}

      {/* Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.1, type: 'spring', stiffness: 150, damping: 15 }}
        className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300"
        aria-hidden="true"
      >
        <span className="text-white text-3xl">{icon}</span>
      </motion.div>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2 }}
        className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-3"
      >
        {title}
      </motion.h3>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.3 }}
        className="text-gray-600 dark:text-gray-400 text-center mb-6 leading-relaxed"
      >
        {description}
      </motion.p>

      {/* Features */}
      <motion.ul
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.4 }}
        className="space-y-3 mb-6"
        role="list"
      >
        {features.map((feature, index) => (
          <motion.li
            key={feature}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.4 + index * 0.08 }}
            className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
          >
            <svg
              className="w-5 h-5 text-primary-500 shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">{feature}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* Price & Duration */}
      {(price || duration) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.5 }}
          className="flex items-center justify-center gap-6 mb-6 pt-6 border-t border-gray-100 dark:border-gray-800"
        >
          {price && (
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{price}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">a partir de</p>
            </div>
          )}
          {duration && (
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{duration}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">duração média</p>
            </div>
          )}
        </motion.div>
      )}

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.6 }}
        className="w-full"
      >
        <Button
          variant={popular ? 'primary' : 'outline'}
          fullWidth
          size="md"
          onClick={onCtaClick}
          className="group-hover:scale-[1.02] transition-transform"
        >
          {ctaText}
          <svg
            className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Button>
      </motion.div>
    </motion.article>
  );
}