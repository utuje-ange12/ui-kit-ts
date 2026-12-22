import { useId, type ReactNode } from "react";
import clsx from "clsx";

export type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
};

type A11y = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

/** Shared label, hint and error wiring for form controls. */
export function Field({ label, hint, error, hideLabel, id, children }: FieldProps & { id?: string; children: (a11y: A11y) => ReactNode }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className={clsx("block text-sm font-medium", hideLabel && "sr-only")}>{label}</label>
      {children({ id: inputId, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && !error && <p id={`${inputId}-hint`} className="text-sm text-slate-500">{hint}</p>}
      {error && <p id={`${inputId}-error`} className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export const CONTROL = "w-full rounded-lg border border-slate-300 px-3 py-2";
