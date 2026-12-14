import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import clsx from "clsx";

export type CardPadding = "none" | "md" | "lg";
const PADDING = { none: "", md: "p-5", lg: "p-8" } satisfies Record<CardPadding, string>;

type CardOwnProps<E extends ElementType> = {
  /** Element or component to render. Defaults to `div`. */
  as?: E;
  padding?: CardPadding;
  children: ReactNode;
  className?: string;
};

export type CardProps<E extends ElementType = "div"> = CardOwnProps<E> &
  Omit<ComponentPropsWithRef<E>, keyof CardOwnProps<E>>;

export function Card<E extends ElementType = "div">({ as, padding = "md", children, className, ...rest }: CardProps<E>) {
  const Component: ElementType = as ?? "div";
  return <Component className={clsx("block rounded-xl border border-slate-200 bg-white", PADDING[padding], className)} {...rest}>{children}</Component>;
}
