import React from 'react';
import { NumericFormat } from 'react-number-format';

type NumericInputProps = {
  value: string;
  onChangeValue: (next: string) => void;
  decimalScale?: number;
  thousandSeparator?: boolean | string;
  allowNegative?: boolean;
  id?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  placeholder?: string;
  className?: string;
  error?: boolean;
  ariaLabel?: string;
};

export const NumericInput = React.forwardRef<HTMLInputElement, NumericInputProps>(
  (
    {
      value,
      onChangeValue,
      decimalScale,
      thousandSeparator,
      allowNegative = false,
      id,
      inputMode,
      placeholder,
      className,
      error,
      ariaLabel,
    },
    ref
  ) => {
    const base =
      'w-full rounded-xl border bg-white px-3 sm:px-4 py-2 md:py-2.5 text-sm md:text-base text-slate-800 outline-none focus:ring-2';
    const variant = error
      ? 'border-red-500 focus:ring-red-500'
      : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500';

    return (
      <NumericFormat
        getInputRef={ref}
        id={id}
        value={value}
        onValueChange={(v) => onChangeValue(v.value)}
        thousandSeparator={thousandSeparator}
        decimalScale={decimalScale}
        allowNegative={allowNegative}
        allowLeadingZeros={false}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={[base, variant, className].filter(Boolean).join(' ')}
      />
    );
  }
);
NumericInput.displayName = 'NumericInput';
