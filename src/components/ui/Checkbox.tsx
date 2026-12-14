import { useId, type ComponentProps } from "react";
import clsx from "clsx";
import { describedBy } from "./Field";

export type CheckboxProps = Omit<ComponentProps<"input">, "size" | "type"> & { label: string; error?: string };

export function Checkbox({ label, error, id, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={clsx("space-y-1", className)}>
      <label htmlFor={inputId} className="flex items-center gap-2">
        <input id={inputId} type="checkbox" aria-invalid={error ? true : undefined} aria-describedby={describedBy(inputId, undefined, error)} className="size-4 accent-brand-600" {...rest} />
        {label}
      </label>
      {error && <p id={`${inputId}-error`} className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
