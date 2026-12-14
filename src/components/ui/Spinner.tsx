import type { ComponentProps } from "react";
import clsx from "clsx";

export type SpinnerSize = "sm" | "md";
const SIZES = { sm: "size-4", md: "size-6" } satisfies Record<SpinnerSize, string>;
export type SpinnerProps = ComponentProps<"span"> & { size?: SpinnerSize };

export function Spinner({ size = "md", className, ...rest }: SpinnerProps) {
  return <span aria-hidden="true" className={clsx("inline-block animate-spin rounded-full border-2 border-current border-t-transparent", SIZES[size], className)} {...rest} />;
}
