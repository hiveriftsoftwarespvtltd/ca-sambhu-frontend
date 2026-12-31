import { describe, it, expect } from 'vitest';
import { calculateGst } from '@/utils/gstCalculator';
import { GST_MODES, SUPPLY_TYPES } from '@/config/gst.config';

describe('calculateGst', () => {
  it('calculates GST exclusive intra-state correctly', () => {
    const res = calculateGst({
      amount: 10000,
      rate: 18,
      mode: GST_MODES.EXCLUSIVE,
      supplyType: SUPPLY_TYPES.INTRA_STATE,
    });
    expect(res.valid).toBe(true);
    expect(res.taxableValue).toBe(10000);
    expect(res.totalGst).toBe(1800);
    expect(res.cgst).toBe(900);
    expect(res.sgstOrUtgst).toBe(900);
    expect(res.igst).toBe(0);
    expect(res.totalAmount).toBe(11800);
  });

  it('calculates GST inclusive correctly', () => {
    const res = calculateGst({
      amount: 11800,
      rate: 18,
      mode: GST_MODES.INCLUSIVE,
      supplyType: SUPPLY_TYPES.INTRA_STATE,
    });
    expect(res.valid).toBe(true);
    expect(res.taxableValue).toBe(10000);
    expect(res.totalGst).toBe(1800);
    expect(res.cgst).toBe(900);
    expect(res.sgstOrUtgst).toBe(900);
  });

  it('assigns full GST to IGST for inter-state supply', () => {
    const res = calculateGst({
      amount: 5000,
      rate: 12,
      mode: GST_MODES.EXCLUSIVE,
      supplyType: SUPPLY_TYPES.INTER_STATE,
    });
    expect(res.valid).toBe(true);
    expect(res.igst).toBe(600);
    expect(res.cgst).toBe(0);
    expect(res.sgstOrUtgst).toBe(0);
    expect(res.totalAmount).toBe(5600);
  });

  it('uses UTGST label when isUnionTerritory is true', () => {
    const res = calculateGst({
      amount: 1000,
      rate: 5,
      mode: GST_MODES.EXCLUSIVE,
      supplyType: SUPPLY_TYPES.INTRA_STATE,
      isUnionTerritory: true,
    });
    expect(res.stateTaxLabel).toBe('UTGST');
  });

  it('handles 0% GST cleanly', () => {
    const res = calculateGst({
      amount: 2500,
      rate: 0,
      mode: GST_MODES.EXCLUSIVE,
    });
    expect(res.valid).toBe(true);
    expect(res.totalGst).toBe(0);
    expect(res.totalAmount).toBe(2500);
  });

  it('reconciles odd paise so CGST + SGST equals total GST exactly', () => {
    const res = calculateGst({
      amount: 100.05,
      rate: 5,
      mode: GST_MODES.EXCLUSIVE,
      supplyType: SUPPLY_TYPES.INTRA_STATE,
    });
    expect(res.valid).toBe(true);
    expect(Math.round((res.cgst + res.sgstOrUtgst) * 100)).toBe(Math.round(res.totalGst * 100));
  });

  it('supports decimal custom rates', () => {
    const res = calculateGst({
      amount: 1000,
      rate: 7.5,
      mode: GST_MODES.EXCLUSIVE,
    });
    expect(res.valid).toBe(true);
    expect(res.totalGst).toBe(75);
    expect(res.totalAmount).toBe(1075);
  });

  it('rejects negative amounts and invalid rates', () => {
    expect(calculateGst({ amount: -100, rate: 18 }).valid).toBe(false);
    expect(calculateGst({ amount: 1000, rate: 150 }).valid).toBe(false);
    expect(calculateGst({ amount: '', rate: 18 }).valid).toBe(false);
    expect(calculateGst({ amount: 1e15, rate: 18 }).valid).toBe(false);
  });
});
