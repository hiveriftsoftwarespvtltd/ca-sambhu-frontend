export const GST_RATE_PRESETS = [
  { label: '0%', value: 0 },
  { label: '5%', value: 5 },
  { label: '12%', value: 12 },
  { label: '18%', value: 18 },
  { label: '28%', value: 28 },
];

export const GST_MODES = {
  EXCLUSIVE: 'exclusive',
  INCLUSIVE: 'inclusive',
};

export const SUPPLY_TYPES = {
  INTRA_STATE: 'intra-state',
  INTER_STATE: 'inter-state',
};

export const MAX_CALC_AMOUNT = 999999999999; // 999 billion INR safety ceiling
export const MAX_GST_RATE = 100;
