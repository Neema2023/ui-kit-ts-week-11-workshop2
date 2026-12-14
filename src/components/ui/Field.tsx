import type { ReactNode } from "react";
import clsx from "clsx";

export type FieldMessages = {
  /** Required: every field must be labelled. */
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
};

export const controlClass = "w-full rounded-lg border border-slate-300 px-3 py-2 aria-invalid:border-red-600";

export const describedBy = (id: string, hint?: string, error?: string) =>
  clsx(hint && !error && `${id}-hint`, error && `${id}-error`) || undefined;

export type FieldProps = FieldMessages & { id: string; className?: string; children: ReactNode };

export function Field({ id, label, hint, error, hideLabel, className, children }: FieldProps) {
  return (
    <div className={clsx("space-y-1", className)}>
      <label htmlFor={id} className={clsx("block text-sm font-medium", hideLabel && "sr-only")}>{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-sm text-slate-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
