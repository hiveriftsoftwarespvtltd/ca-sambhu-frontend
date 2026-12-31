import { motion as Motion } from 'motion/react';
import { MOTION_EASE, MOTION_DURATION } from '@/config/motion.config';

export function RouteTransition({ children }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE }}
    >
      {children}
    </Motion.div>
  );
}

export function ScrollReveal({ children, className, delay = 0 }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: MOTION_DURATION.reveal, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}
