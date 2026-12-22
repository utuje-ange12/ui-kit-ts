import { CONTROL, Field, type FieldProps } from "./Field";

export type SelectProps<T> = FieldProps & {
  options: readonly T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (option: T) => string;
  getKey: (option: T) => string | number;
};

export function Select<T>({ options, value, onChange, getLabel, getKey, ...field }: SelectProps<T>) {
  return (
    <Field {...field}>
      {(a11y) => (
        <select {...a11y} className={CONTROL} value={value !== null ? String(getKey(value)) : ""}
          onChange={(e) => {
            const next = options.find((o) => String(getKey(o)) === e.target.value);
            if (next !== undefined) onChange(next);
          }}>
          <option value="" disabled>Choose…</option>
          {options.map((o) => <option key={getKey(o)} value={String(getKey(o))}>{getLabel(o)}</option>)}
        </select>
      )}
    </Field>
  );
}
