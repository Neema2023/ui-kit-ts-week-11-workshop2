import type { ComponentProps } from "react";
import clsx from "clsx";

export type BadgeVariant = "neutral" | "success" | "warning" | "danger";
const VARIANTS = {
  neutral: "bg-slate-100 text-slate-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-900",
  danger: "bg-red-100 text-red-800",
} satisfies Record<BadgeVariant, string>;
export type BadgeProps = ComponentProps<"span"> & { variant?: BadgeVariant };

export function Badge({ variant = "neutral", className, ...rest }: BadgeProps) {
  return <span className={clsx("inline-block rounded-full px-2.5 py-0.5 text-xs font-medium", VARIANTS[variant], className)} {...rest} />;
}
