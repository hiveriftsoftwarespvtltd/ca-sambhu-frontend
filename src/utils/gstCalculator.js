import { GST_MODES, MAX_CALC_AMOUNT, MAX_GST_RATE, SUPPLY_TYPES } from '@/config/gst.config';

function roundToPaise(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Pure, decimal-safe (paise-reconciled) GST calculation utility.
 * Independent of React for straightforward unit testing.
 */
export function calculateGst({
  amount,
  rate,
  mode = GST_MODES.EXCLUSIVE,
  supplyType = SUPPLY_TYPES.INTRA_STATE,
  isUnionTerritory = false,
}) {
  const numericAmount = Number(amount);
  const numericRate = Number(rate);

  if (amount === '' || amount === null || amount === undefined || !Number.isFinite(numericAmount)) {
    return { valid: false, error: 'Please enter a valid amount.' };
  }
  if (numericAmount < 0) {
    return { valid: false, error: 'Amount cannot be negative.' };
  }
  if (numericAmount > MAX_CALC_AMOUNT) {
    return { valid: false, error: 'Amount exceeds the maximum supported calculation limit.' };
  }

  if (rate === '' || rate === null || rate === undefined || !Number.isFinite(numericRate)) {
    return { valid: false, error: 'Please enter a valid GST rate.' };
  }
  if (numericRate < 0 || numericRate > MAX_GST_RATE) {
    return { valid: false, error: `GST rate must be between 0% and ${MAX_GST_RATE}%.` };
  }

  let taxableValue;
  let totalGst;
  let totalAmount;

  if (mode === GST_MODES.INCLUSIVE) {
    totalAmount = roundToPaise(numericAmount);
    const divisor = 1 + numericRate / 100;
    taxableValue = roundToPaise(totalAmount / divisor);
    totalGst = roundToPaise(totalAmount - taxableValue);
  } else {
    taxableValue = roundToPaise(numericAmount);
    totalGst = roundToPaise((taxableValue * numericRate) / 100);
    totalAmount = roundToPaise(taxableValue + totalGst);
  }

  if (!Number.isFinite(taxableValue) || !Number.isFinite(totalGst) || !Number.isFinite(totalAmount)) {
    return { valid: false, error: 'Calculation produced a non-finite result.' };
  }

  let cgst = 0;
  let sgstOrUtgst = 0;
  let igst = 0;

  if (supplyType === SUPPLY_TYPES.INTER_STATE) {
    igst = totalGst;
  } else {
    // Reconcile paise cleanly so cgst + sgstOrUtgst === totalGst always
    const totalPaise = Math.round(totalGst * 100);
    const cgstPaise = Math.floor(totalPaise / 2);
    const sgstPaise = totalPaise - cgstPaise;
    cgst = cgstPaise / 100;
    sgstOrUtgst = sgstPaise / 100;
  }

  return {
    valid: true,
    error: null,
    mode,
    supplyType,
    stateTaxLabel: isUnionTerritory ? 'UTGST' : 'SGST',
    originalAmount: roundToPaise(numericAmount),
    taxableValue,
    gstRate: numericRate,
    totalGst,
    cgst,
    sgstOrUtgst,
    igst,
    totalAmount,
  };
}
