import type { ComponentProps } from "react";
import clsx from "clsx";
import { CONTROL, Field, type FieldProps } from "./Field";

export type InputProps = Omit<ComponentProps<"input">, "size"> & FieldProps;

export function Input({ label, hint, error, hideLabel, id, className, ...rest }: InputProps) {
  return (
    <Field label={label} hint={hint} error={error} hideLabel={hideLabel} id={id}>
      {(a11y) => <input {...rest} {...a11y} className={clsx(CONTROL, className)} />}
    </Field>
  );
}
