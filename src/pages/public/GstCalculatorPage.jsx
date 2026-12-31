import { useState, useMemo } from 'react';
import { Copy, Printer, RotateCcw, Calculator, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Button } from '@/components/common/Button';
import { SEO } from '@/components/seo/SEO';
import { IMAGES } from '@/config/images.config';
import { GST_MODES, GST_RATE_PRESETS, SUPPLY_TYPES } from '@/config/gst.config';
import { calculateGst } from '@/utils/gstCalculator';
import { formatINR, cn } from '@/utils/format';

export function GstCalculatorPage() {
  const [amount, setAmount] = useState('10000');
  const [mode, setMode] = useState(GST_MODES.EXCLUSIVE);
  const [selectedRate, setSelectedRate] = useState(18);
  const [customRate, setCustomRate] = useState('');
  const [useCustomRate, setUseCustomRate] = useState(false);
  const [supplyType, setSupplyType] = useState(SUPPLY_TYPES.INTRA_STATE);
  const [isUnionTerritory, setIsUnionTerritory] = useState(false);

  const effectiveRate = useCustomRate ? customRate : selectedRate;

  const result = useMemo(
    () =>
      calculateGst({
        amount,
        rate: effectiveRate,
        mode,
        supplyType,
        isUnionTerritory,
      }),
    [amount, effectiveRate, mode, supplyType, isUnionTerritory],
  );

  const handleReset = () => {
    setAmount('10000');
    setMode(GST_MODES.EXCLUSIVE);
    setSelectedRate(18);
    setCustomRate('');
    setUseCustomRate(false);
    setSupplyType(SUPPLY_TYPES.INTRA_STATE);
    setIsUnionTerritory(false);
  };

  const handleCopy = async () => {
    if (!result.valid) return;
    const lines = [
      `GST Calculation Summary (${result.mode === GST_MODES.EXCLUSIVE ? 'GST Exclusive' : 'GST Inclusive'})`,
      `Taxable Value: ${formatINR(result.taxableValue)}`,
      `GST Rate: ${result.gstRate}%`,
      ...(result.supplyType === SUPPLY_TYPES.INTRA_STATE
        ? [
            `CGST (${result.gstRate / 2}%): ${formatINR(result.cgst)}`,
            `${result.stateTaxLabel} (${result.gstRate / 2}%): ${formatINR(result.sgstOrUtgst)}`,
          ]
        : [`IGST (${result.gstRate}%): ${formatINR(result.igst)}`]),
      `Total GST: ${formatINR(result.totalGst)}`,
      `Final Invoice Amount: ${formatINR(result.totalAmount)}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      toast.success('Calculation summary copied to clipboard.');
    } catch {
      toast.error('Unable to copy. Please copy the values manually.');
    }
  };

  return (
    <>
      <SEO
        title="GST Calculator"
        description="Free GST Exclusive and GST Inclusive calculator with CGST, SGST/UTGST, and IGST breakdowns in INR."
        path="/tools/gst-calculator"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'GST Calculator',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
        }}
      />

      <section className="relative overflow-hidden bg-[#071A3E] py-14 text-white">
        <img
          src={IMAGES.pages.gstHero}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Financial Tools', to: '/tools' },
              { label: 'GST Calculator' },
            ]}
            light
          />
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4761C] text-[#071A3E]">
              <Calculator className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="heading-h1 text-white">GST Calculator</h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Instantly compute GST-exclusive and GST-inclusive amounts in Indian Rupees with
            paise-reconciled CGST, SGST/UTGST, and IGST breakdowns.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Input Card */}
            <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-[#0E2A5E]">Calculation Inputs</h2>

              {/* Mode Toggle */}
              <div className="mt-5">
                <span className="block text-sm font-medium text-[#0E2A5E]">Calculation Mode</span>
                <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-[#F0F5FC] p-1">
                  <button
                    type="button"
                    onClick={() => setMode(GST_MODES.EXCLUSIVE)}
                    className={cn(
                      'min-h-[42px] rounded-lg text-sm font-semibold transition-colors cursor-pointer',
                      mode === GST_MODES.EXCLUSIVE
                        ? 'bg-[#0E2A5E] text-white shadow-sm'
                        : 'text-[#3D5080] hover:text-[#0E2A5E]',
                    )}
                  >
                    GST Exclusive (+ GST)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode(GST_MODES.INCLUSIVE)}
                    className={cn(
                      'min-h-[42px] rounded-lg text-sm font-semibold transition-colors cursor-pointer',
                      mode === GST_MODES.INCLUSIVE
                        ? 'bg-[#0E2A5E] text-white shadow-sm'
                        : 'text-[#3D5080] hover:text-[#0E2A5E]',
                    )}
                  >
                    GST Inclusive (Remove)
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div className="mt-5">
                <label htmlFor="gst-amount" className="block text-sm font-medium text-[#0E2A5E]">
                  {mode === GST_MODES.EXCLUSIVE ? 'Base Amount (INR)' : 'Total Amount Including GST (INR)'}
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#667085]">
                    ₹
                  </span>
                  <input
                    id="gst-amount"
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full min-h-[48px] rounded-lg border border-[#D0D5DD] bg-white pl-8 pr-4 text-base font-semibold text-[#0E2A5E] tabular-nums focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
                  />
                </div>
              </div>

              {/* GST Rate */}
              <div className="mt-5">
                <span className="block text-sm font-medium text-[#0E2A5E]">GST Rate (%)</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {GST_RATE_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => {
                        setUseCustomRate(false);
                        setSelectedRate(preset.value);
                      }}
                      className={cn(
                        'min-h-[42px] min-w-[64px] rounded-lg border px-3 text-sm font-semibold tabular-nums transition-colors cursor-pointer',
                        !useCustomRate && selectedRate === preset.value
                          ? 'border-[#0E2A5E] bg-[#0E2A5E] text-white'
                          : 'border-[#D0D5DD] bg-white text-[#0E2A5E] hover:bg-[#F0F5FC]',
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setUseCustomRate(true)}
                    className={cn(
                      'min-h-[42px] rounded-lg border px-3.5 text-sm font-semibold transition-colors cursor-pointer',
                      useCustomRate
                        ? 'border-[#0E2A5E] bg-[#0E2A5E] text-white'
                        : 'border-[#D0D5DD] bg-white text-[#0E2A5E] hover:bg-[#F0F5FC]',
                    )}
                  >
                    Custom
                  </button>
                </div>
                {useCustomRate ? (
                  <div className="mt-3">
                    <label htmlFor="gst-custom-rate" className="block text-xs font-medium text-[#667085]">
                      Enter custom GST rate (0 – 100%)
                    </label>
                    <input
                      id="gst-custom-rate"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      inputMode="decimal"
                      value={customRate}
                      onChange={(e) => setCustomRate(e.target.value)}
                      placeholder="e.g. 7.5"
                      className="mt-1 w-full min-h-[44px] rounded-lg border border-[#D0D5DD] px-3.5 text-sm font-semibold text-[#0E2A5E] tabular-nums focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
                    />
                  </div>
                ) : null}
              </div>

              {/* Supply Type */}
              <div className="mt-5">
                <span className="block text-sm font-medium text-[#0E2A5E]">Supply Type</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSupplyType(SUPPLY_TYPES.INTRA_STATE)}
                    className={cn(
                      'min-h-[44px] rounded-lg border px-3 text-sm font-semibold transition-colors cursor-pointer',
                      supplyType === SUPPLY_TYPES.INTRA_STATE
                        ? 'border-[#0E2A5E] bg-[#F0F5FC] text-[#0E2A5E]'
                        : 'border-[#D0D5DD] bg-white text-[#3D5080] hover:bg-[#F8FBFF]',
                    )}
                  >
                    Intra-State (CGST + SGST)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSupplyType(SUPPLY_TYPES.INTER_STATE)}
                    className={cn(
                      'min-h-[44px] rounded-lg border px-3 text-sm font-semibold transition-colors cursor-pointer',
                      supplyType === SUPPLY_TYPES.INTER_STATE
                        ? 'border-[#0E2A5E] bg-[#F0F5FC] text-[#0E2A5E]'
                        : 'border-[#D0D5DD] bg-white text-[#3D5080] hover:bg-[#F8FBFF]',
                    )}
                  >
                    Inter-State (IGST)
                  </button>
                </div>

                {supplyType === SUPPLY_TYPES.INTRA_STATE ? (
                  <label className="mt-3 inline-flex items-center gap-2 text-xs text-[#3D5080] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isUnionTerritory}
                      onChange={(e) => setIsUnionTerritory(e.target.checked)}
                      className="h-4 w-4 rounded border-[#D0D5DD] accent-[#0E2A5E]"
                    />
                    Use UTGST terminology (Union Territory without legislature)
                  </label>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#CDD9F0] pt-5 no-print">
                <Button variant="secondary" size="sm" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset
                </Button>
              </div>
            </div>

            {/* Result Card */}
            <div className="flex flex-col rounded-2xl border border-[#0E2A5E]/15 bg-[#071A3E] p-6 md:p-8 text-white shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-white">Calculation Summary</h2>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F4761C]">
                  {mode === GST_MODES.EXCLUSIVE ? 'GST Exclusive' : 'GST Inclusive'}
                </span>
              </div>

              {!result.valid ? (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100" role="alert">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{result.error}</span>
                </div>
              ) : (
                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <dl className="space-y-4 text-sm tabular-nums" aria-live="polite" aria-atomic="false">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <dt className="text-slate-300">Original Entered Amount</dt>
                      <dd className="text-base font-semibold text-white">
                        {formatINR(result.originalAmount)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <dt className="text-slate-300">Taxable Value</dt>
                      <dd className="text-base font-semibold text-white">
                        {formatINR(result.taxableValue)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <dt className="text-slate-300">GST Rate</dt>
                      <dd className="font-semibold text-[#F4761C]">{result.gstRate}%</dd>
                    </div>

                    {result.supplyType === SUPPLY_TYPES.INTRA_STATE ? (
                      <>
                        <div className="flex items-center justify-between">
                          <dt className="text-slate-300">CGST ({result.gstRate / 2}%)</dt>
                          <dd className="font-medium text-white">{formatINR(result.cgst)}</dd>
                        </div>
                        <div className="flex items-center justify-between">
                          <dt className="text-slate-300">
                            {result.stateTaxLabel} ({result.gstRate / 2}%)
                          </dt>
                          <dd className="font-medium text-white">
                            {formatINR(result.sgstOrUtgst)}
                          </dd>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center justify-between">
                        <dt className="text-slate-300">IGST ({result.gstRate}%)</dt>
                        <dd className="font-medium text-white">{formatINR(result.igst)}</dd>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-white/15 pt-3">
                      <dt className="font-semibold text-slate-200">Total GST Amount</dt>
                      <dd className="text-lg font-bold text-[#F4761C]">
                        {formatINR(result.totalGst)}
                      </dd>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-white/10 p-4">
                      <dt className="text-base font-bold text-white">Final Invoice Amount</dt>
                      <dd className="text-2xl font-extrabold text-white break-all text-right">
                        {formatINR(result.totalAmount)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3 no-print">
                    <Button variant="primary" size="sm" onClick={handleCopy}>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Summary
                    </Button>
                    <Button variant="outlineLight" size="sm" onClick={() => window.print()}>
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      Print
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Educational Section & Disclaimer */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0E2A5E]">GST Exclusive vs Inclusive</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5080]">
                In <strong>GST Exclusive</strong> mode, tax is added on top of the base taxable
                value: <code className="rounded bg-[#F0F5FC] px-1.5 py-0.5 text-xs">GST = Base × Rate / 100</code>.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5080]">
                In <strong>GST Inclusive</strong> mode, tax is extracted from the total amount:
                <code className="ml-1 rounded bg-[#F0F5FC] px-1.5 py-0.5 text-xs">Base = Total / (1 + Rate / 100)</code>.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
              <h2 className="font-bold text-amber-950">Disclaimer</h2>
              <p className="mt-2 leading-relaxed">
                This calculator provides arithmetic estimates strictly based on the values, rate,
                and supply type you select. It does not determine statutory GST applicability,
                HSN/SAC classification, compensation cess, exemptions, or place-of-supply rules.
                Verify applicable GST rates with a qualified professional before issuing tax
                invoices.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

export function ToolsOverviewPage() {
  return (
    <>
      <SEO title="Financial Tools" description="Interactive financial calculators." path="/tools" />
      <section className="relative overflow-hidden bg-[#071A3E] py-14 text-white">
        <img
          src={IMAGES.pages.gstHero}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Financial Tools' }]} light />
          <h1 className="heading-h1 text-white">Financial Tools</h1>
          <p className="mt-3 max-w-2xl text-slate-200">
            Browser-based calculation utilities for quick estimation and planning.
          </p>
        </Container>
      </section>
      <Section>
        <Container>
          <div className="max-w-lg rounded-2xl border border-[#CDD9F0] bg-white p-7 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FC] text-[#0E2A5E]">
              <Calculator className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-[#0E2A5E]">GST Calculator</h2>
            <p className="mt-2 text-sm text-[#3D5080]">
              Calculate GST-exclusive and GST-inclusive invoice amounts with CGST, SGST/UTGST, and
              IGST splits.
            </p>
            <Button variant="primary" size="sm" className="mt-5" to="/tools/gst-calculator">
              Launch Calculator
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
