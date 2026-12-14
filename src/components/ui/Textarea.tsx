import { useId, type ComponentProps } from "react";
import { Field, controlClass, describedBy, type FieldMessages } from "./Field";

export type TextareaProps = ComponentProps<"textarea"> & FieldMessages;

export function Textarea({ label, hint, error, hideLabel, id, className, ...rest }: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field id={inputId} label={label} hint={hint} error={error} hideLabel={hideLabel} className={className}>
      <textarea id={inputId} aria-invalid={error ? true : undefined} aria-describedby={describedBy(inputId, hint, error)} className={controlClass} {...rest} />
    </Field>
  );
}
