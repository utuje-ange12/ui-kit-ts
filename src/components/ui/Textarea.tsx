import type { ComponentProps } from "react";
import clsx from "clsx";
import { CONTROL, Field, type FieldProps } from "./Field";

export type TextareaProps = ComponentProps<"textarea"> & FieldProps;

export function Textarea({ label, hint, error, hideLabel, id, className, ...rest }: TextareaProps) {
  return (
    <Field label={label} hint={hint} error={error} hideLabel={hideLabel} id={id}>
      {(a11y) => <textarea {...rest} {...a11y} className={clsx(CONTROL, className)} />}
    </Field>
  );
}
