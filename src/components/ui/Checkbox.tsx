import type { ComponentProps } from "react";
import clsx from "clsx";
import { Field, type FieldProps } from "./Field";

export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & Omit<FieldProps, "hideLabel">;

export function Checkbox({ label, hint, error, id, className, ...rest }: CheckboxProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(a11y) => <input {...rest} {...a11y} type="checkbox" className={clsx("size-5 accent-brand-600", className)} />}
    </Field>
  );
}
