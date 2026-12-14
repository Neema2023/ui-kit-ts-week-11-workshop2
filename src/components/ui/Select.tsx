import { useId, type ComponentProps } from "react";
import { Field, controlClass, describedBy, type FieldMessages } from "./Field";

export type SelectProps<T> = Omit<ComponentProps<"select">, "value" | "onChange" | "children"> &
  FieldMessages & {
    options: readonly T[];
    value: T | null;
    onChange: (value: T) => void;
    getLabel: (option: T) => string;
    getKey: (option: T) => string | number;
  };

export function Select<T>({ label, hint, error, hideLabel, id, className, options, value, onChange, getLabel, getKey, ...rest }: SelectProps<T>) {
  const autoId = useId();
  const selectId = id ?? autoId;
  return (
    <Field id={selectId} label={label} hint={hint} error={error} hideLabel={hideLabel} className={className}>
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(selectId, hint, error)}
        className={controlClass}
        {...rest}
        value={value !== null ? String(getKey(value)) : ""}
        onChange={(e) => {
          const next = options.find((o) => String(getKey(o)) === e.target.value);
          if (next !== undefined) onChange(next);
        }}
      >
        <option value="" disabled>Choose…</option>
        {options.map((o) => <option key={getKey(o)} value={String(getKey(o))}>{getLabel(o)}</option>)}
      </select>
    </Field>
  );
}
