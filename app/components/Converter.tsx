import React, { useEffect, useState } from 'react'
import Labels from './Label'
import { NumericInput } from './Input'
import currency from 'currency.js';

type Edited = 'usd' | 'irr' | 'rate' | null;

const Converter: React.FC = () => {
  const [usd, setUsd] = useState<string>('');
  const [irr, setIrr] = useState<string>('');
  const [rate, setRate] = useState<string>('100000');
  const [lastEdited, setLastEdited] = useState<Edited>(null);

  const RATE = Number(rate);
  const fmtUSD = (n: number) => Number.isFinite(n) ? (Math.round(n * 100) / 100).toFixed(2) : '';
  const fmtIRR = (n: number) => Number.isFinite(n) ? String(Math.round(n)) : '';

  useEffect(() => {
    if (!RATE || RATE <= 0) return;
    if (lastEdited === 'usd') {
      const u = Number(usd);
      const next = Number.isFinite(u) ? fmtIRR(currency(u).multiply(RATE).value) : '';
      if (irr !== next) setIrr(next);
    } else if (lastEdited === 'irr') {
      const r = Number(irr);
      const next = Number.isFinite(r) ? fmtUSD(currency(r).divide(RATE).value) : '';
      if (usd !== next) setUsd(next);
    } else if (lastEdited === 'rate') {
      if (usd) {
        const u = Number(usd);
        const next = Number.isFinite(u) ? fmtIRR(currency(u).multiply(RATE).value) : '';
        if (irr !== next) setIrr(next);
      } else if (irr) {
        const r = Number(irr);
        const next = Number.isFinite(r) ? fmtUSD(currency(r).divide(RATE).value) : '';
        if (usd !== next) setUsd(next);
      }
    }
  }, [usd, irr, RATE, lastEdited]);

  return (
    <div dir='rtl' className='w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl p-4 sm:p-6 md:p-8 flex flex-col gap-2 sm:gap-3 md:gap-4 justify-start border border-slate-200 rounded-2xl bg-white/90'>
      <h1 className='font-bold text-lg sm:text-xl md:text-2xl'>مبدل دلار به ریال</h1>
      <p className='font-light text-slate-500 text-sm md:text-base mb-2 md:mb-4'>نرخ تبدیل را میتوانید تغییر دهید</p>

      <Labels name="نرخ (۱ دلار چند ریال؟)" />
      <NumericInput
        id="rate"
        value={rate}
        onChangeValue={(v) => { setRate(v); setLastEdited('rate'); }}
        thousandSeparator
        decimalScale={0}
        inputMode="numeric"
        placeholder="مثلاً 55000"
        aria-label="نرخ تبدیل ریال به ازای هر ۱ دلار"
        aria-describedby={!RATE || RATE <= 0 ? "rate-error" : "rate-help"}
        aria-invalid={!RATE || RATE <= 0 || undefined}
      />

      {(!RATE || RATE <= 0) ? (
        <span id="rate-error" className="text-xs md:text-sm text-red-600">
          لطفاً نرخ معتبر بزرگ‌تر از صفر وارد کنید.
        </span>
      ) : (
        <span id="rate-help" className="text-xs md:text-sm text-slate-500">
          هر ۱ دلار = {new Intl.NumberFormat('fa-IR').format(RATE)} ریال
        </span>
      )}

      <Labels name="دلار (USD)" />
      <NumericInput
        id="usd"
        value={usd}
        onChangeValue={(v) => { setUsd(v); setLastEdited('usd'); }}
        thousandSeparator
        decimalScale={2}
        inputMode="decimal"
        placeholder="مثلاً 12.5"
        aria-label="مبلغ به دلار"
        aria-describedby="usd-help"
      />
      <span id="usd-help" className="text-xs md:text-sm text-slate-500">
        با تغییر دلار، ریال خودکار محاسبه می‌شود.
      </span>

      <Labels name="ریال (IRR)" />
      <NumericInput
        id="irr"
        value={irr}
        onChangeValue={(v) => { setIrr(v); setLastEdited('irr'); }}
        thousandSeparator
        decimalScale={0}
        inputMode="numeric"
        placeholder="مثلاً 700000"
        aria-label="مبلغ به ریال"
        aria-describedby="irr-help"
      />
      <span id="irr-help" className="text-xs md:text-sm text-slate-500">
        با تغییر ریال، دلار خودکار محاسبه می‌شود.
      </span>
    </div>
  )
}

export default Converter
