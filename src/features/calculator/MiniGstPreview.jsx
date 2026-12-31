import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { GST_MODES, GST_RATE_PRESETS, SUPPLY_TYPES } from '@/config/gst.config';
import { calculateGst } from '@/utils/gstCalculator';
import { formatINR, cn } from '@/utils/format';

export function MiniGstPreview() {
  const [amount, setAmount] = useState('10000');
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState(GST_MODES.EXCLUSIVE);

  const result = useMemo(
    () =>
      calculateGst({
        amount,
        rate,
        mode,
        supplyType: SUPPLY_TYPES.INTRA_STATE,
      }),
    [amount, rate, mode],
  );

  return (
    <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-7 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0E2A5E]">
          Quick GST Estimator
        </p>
        <div className="inline-flex rounded-lg bg-[#F0F5FC] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode(GST_MODES.EXCLUSIVE)}
            className={cn(
              'rounded-md px-2.5 py-1 transition-colors cursor-pointer',
              mode === GST_MODES.EXCLUSIVE ? 'bg-[#0E2A5E] text-white' : 'text-[#3D5080]',
            )}
          >
            Exclusive
          </button>
          <button
            type="button"
            onClick={() => setMode(GST_MODES.INCLUSIVE)}
            className={cn(
              'rounded-md px-2.5 py-1 transition-colors cursor-pointer',
              mode === GST_MODES.INCLUSIVE ? 'bg-[#0E2A5E] text-white' : 'text-[#3D5080]',
            )}
          >
            Inclusive
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="mini-gst-amount" className="block text-xs font-semibold text-[#3D5080]">
          Amount (INR)
        </label>
        <input
          id="mini-gst-amount"
          type="number"
          min="0"
          step="1"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mt-1 w-full min-h-[42px] rounded-lg border border-[#CDD9F0] px-3 text-base font-bold text-[#0E2A5E] tabular-nums focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {GST_RATE_PRESETS.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setRate(p.value)}
            className={cn(
              'min-h-[34px] rounded-md border px-2.5 text-xs font-semibold tabular-nums cursor-pointer',
              rate === p.value
                ? 'border-[#0E2A5E] bg-[#0E2A5E] text-white'
                : 'border-[#CDD9F0] bg-[#F8FBFF] text-[#0E2A5E] hover:bg-[#F0F5FC]',
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {result.valid ? (
        <dl className="mt-5 space-y-2 border-t border-[#CDD9F0] pt-4 text-sm tabular-nums">
          <div className="flex justify-between">
            <dt className="text-[#5C6B8A]">Taxable Value</dt>
            <dd className="font-semibold text-[#0E2A5E]">{formatINR(result.taxableValue)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#5C6B8A]">
              CGST ({result.gstRate / 2}%) + SGST ({result.gstRate / 2}%)
            </dt>
            <dd className="font-semibold text-[#0E2A5E]">{formatINR(result.totalGst)}</dd>
          </div>
          <div className="flex justify-between border-t border-[#CDD9F0] pt-2.5 text-base">
            <dt className="font-bold text-[#0E2A5E]">Total Amount</dt>
            <dd className="font-extrabold text-[#F4761C]">{formatINR(result.totalAmount)}</dd>
          </div>
        </dl>
      ) : (
        <p className="mt-4 text-xs text-[#DC2626]">{result.error}</p>
      )}

      <Button variant="navy" size="sm" to="/tools/gst-calculator" className="mt-5 w-full">
        Open Full GST Calculator
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
