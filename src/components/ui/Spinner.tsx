import clsx from "clsx";

export type SpinnerProps = { size?: "sm" | "md" };

export function Spinner({ size = "md" }: SpinnerProps) {
  return <span aria-hidden="true" className={clsx("inline-block animate-spin rounded-full border-2 border-current border-t-transparent", size === "sm" ? "size-4" : "size-6")} />;
}
