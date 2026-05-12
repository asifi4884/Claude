'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

export function QuestionCard({
  stepKey,
  title,
  hint,
  children,
}: {
  stepKey: string;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stepKey}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.4, ease: [0.28, 0.16, 0.22, 1] }}
        className="w-full max-w-prose mx-auto"
      >
        <h2 className="text-display font-light leading-tight">{title}</h2>
        {hint ? <p className="mt-3 text-ink/50 text-base">{hint}</p> : null}
        <div className="mt-10">{children}</div>
      </motion.div>
    </AnimatePresence>
  );
}
