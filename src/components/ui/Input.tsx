import { useId, type ComponentProps } from "react";
import { Field, controlClass, describedBy, type FieldMessages } from "./Field";

export type InputProps = Omit<ComponentProps<"input">, "size"> & FieldMessages;

export function Input({ label, hint, error, hideLabel, id, className, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field id={inputId} label={label} hint={hint} error={error} hideLabel={hideLabel} className={className}>
      <input id={inputId} aria-invalid={error ? true : undefined} aria-describedby={describedBy(inputId, hint, error)} className={controlClass} {...rest} />
    </Field>
  );
}
