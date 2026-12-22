import { createContext, useContext, useId, useState, type KeyboardEvent, type ReactNode } from "react";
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

export type TabListProps = { label: string; children: ReactNode };
export function TabList({ label, children }: TabListProps) {
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const current = tabs.findIndex((t) => t === document.activeElement);
    const next = tabs[(current + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    next?.focus();
    next?.click();
  }
  return <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex gap-1 border-b border-slate-200">{children}</div>;
}

export type TabProps = { value: string; children: ReactNode };
export function Tab({ value, children }: TabProps) {
  const { active, setActive, baseId } = useTabs();
  const selected = active === value;
  return (
    <button type="button" role="tab" id={`${baseId}-tab-${value}`} aria-selected={selected} aria-controls={`${baseId}-panel-${value}`} tabIndex={selected ? 0 : -1} onClick={() => setActive(value)} className={clsx("px-4 py-2", selected ? "border-b-2 border-brand-600 font-semibold" : "text-slate-500")}>
      {children}
    </button>
  );
}

export function TabPanel({ value, children }: TabProps) {
  const { active, baseId } = useTabs();
  if (active !== value) return null;
  return <div role="tabpanel" id={`${baseId}-panel-${value}`} aria-labelledby={`${baseId}-tab-${value}`} className="py-4">{children}</div>;
}
