import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";

export type ListProps<T> = Omit<ComponentProps<"ul">, "children"> & {
  items: readonly T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => ReactNode;
  /** Shown when there are no items. */
  emptyMessage?: string;
};

export function List<T>({ items, getKey, renderItem, emptyMessage = "Nothing to show yet.", className, ...rest }: ListProps<T>) {
  if (items.length === 0) return <p className="text-slate-500">{emptyMessage}</p>;
  return (
    <ul className={clsx("divide-y rounded-lg border", className)} {...rest}>
      {items.map((item) => <li key={getKey(item)} className="px-3 py-2">{renderItem(item)}</li>)}
    </ul>
  );
}
