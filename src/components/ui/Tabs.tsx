import { createContext, useContext, useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from "react";
import clsx from "clsx";

type TabsContextValue = { active: string; setActive: (id: string) => void; baseId: string };
const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs.* components must be used inside <Tabs>");
  return ctx;
}

export type TabsProps = { defaultValue: string; children: ReactNode };
export function Tabs({ defaultValue, children }: TabsProps) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId();
  return <TabsContext value={{ active, setActive, baseId }}>{children}</TabsContext>;
}

function moveFocus(e: KeyboardEvent<HTMLDivElement>) {
  const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const i = tabs.findIndex((t) => t === document.activeElement);
  const targets: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
  const target = targets[e.key];
  if (target === undefined) return;
  e.preventDefault();
  const next = tabs[(target + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
}

export type TabListProps = { children: ReactNode; label: string };
export function TabList({ children, label }: TabListProps) {
  return <div role="tablist" aria-label={label} onKeyDown={moveFocus} className="flex gap-1 border-b">{children}</div>;
}

export type TabProps = Omit<ComponentProps<"button">, "value"> & { value: string };
export function Tab({ value, className, onClick, ...rest }: TabProps) {
  const { active, setActive, baseId } = useTabs();
  const selected = active === value;
  return (
    <button type="button" role="tab" id={`${baseId}-tab-${value}`} aria-selected={selected} aria-controls={`${baseId}-panel-${value}`} tabIndex={selected ? 0 : -1} onClick={(e) => { onClick?.(e); setActive(value); }} className={clsx("px-4 py-2", selected ? "border-b-2 border-brand-600 font-semibold" : "text-slate-500", className)} {...rest} />
  );
}

export type TabPanelProps = { value: string; children: ReactNode };
export function TabPanel({ value, children }: TabPanelProps) {
  const { active, baseId } = useTabs();
  return <div role="tabpanel" id={`${baseId}-panel-${value}`} aria-labelledby={`${baseId}-tab-${value}`} hidden={active !== value} className="py-4">{children}</div>;
}
