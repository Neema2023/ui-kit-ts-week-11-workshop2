import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";

type AlertBase = Omit<ComponentProps<"div">, "title" | "role" | "children"> & {
  title?: string;
  children: ReactNode;
  /** Shows a dismiss button when provided. */
  onClose?: () => void;
};

export type AlertProps =
  | (AlertBase & { type: "info" | "success" | "warning"; onRetry?: never })
  | (AlertBase & { type: "error"; onRetry?: () => void });

const STYLES = {
  info: "border-sky-300 bg-sky-50",
  success: "border-green-300 bg-green-50",
  warning: "border-amber-300 bg-amber-50",
  error: "border-red-300 bg-red-50",
} satisfies Record<AlertProps["type"], string>;

export function Alert({ type, title, children, onClose, onRetry, className, ...rest }: AlertProps) {
  return (
    <div role={type === "error" ? "alert" : "status"} className={clsx("flex gap-3 rounded-lg border p-4", STYLES[type], className)} {...rest}>
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
        {onRetry && <button type="button" onClick={onRetry} className="mt-2 underline">Retry</button>}
      </div>
      {onClose && <button type="button" onClick={onClose} aria-label="Dismiss">✕</button>}
    </div>
  );
}
