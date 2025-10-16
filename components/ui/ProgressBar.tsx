"use client";

import clsx from "clsx";

type ProgressBarProps = {
  value: number;
  label?: string;
  className?: string;
};

export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const safeValue = Math.min(Math.max(value, 0), 100);
  return (
    <div className={clsx("w-full", className)}>
      {label ? (
        <div className="mb-1 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span>{label}</span>
          <span aria-live="polite" aria-atomic="true">
            {safeValue}%
          </span>
        </div>
      ) : null}
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safeValue}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 via-teal-400 to-sunshine-400 transition-all duration-500"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
