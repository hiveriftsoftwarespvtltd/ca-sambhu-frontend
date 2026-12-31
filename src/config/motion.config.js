export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.15,
  standard: 0.22,
  reveal: 0.45,
  heroCrossfade: 0.7,
};

export const ROUTE_TRANSITION = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE },
};

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE },
};
