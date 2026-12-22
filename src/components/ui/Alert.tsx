import type { ReactNode } from "react";
import clsx from "clsx";

type AlertBase = { title?: string; children: ReactNode; onClose?: () => void };

export type AlertProps =
  | (AlertBase & { type: "info" | "success" | "warning" })
  | (AlertBase & { type: "error"; /** Shows a Retry button. */ onRetry?: () => void });

const STYLES = {
  info: "bg-sky-50 border-sky-300",
  success: "bg-green-50 border-green-300",
  warning: "bg-amber-50 border-amber-300",
  error: "bg-red-50 border-red-300",
} satisfies Record<AlertProps["type"], string>;

export function Alert(props: AlertProps) {
  const { type, title, children, onClose } = props;
  return (
    <div role={type === "error" ? "alert" : "status"} className={clsx("rounded-lg border p-4", STYLES[type])}>
      {title && <p className="font-semibold">{title}</p>}
      <div>{children}</div>
      {props.type === "error" && props.onRetry && <button type="button" onClick={props.onRetry} className="mr-4 underline">Retry</button>}
      {onClose && <button type="button" onClick={onClose} className="underline">Close</button>}
    </div>
  );
}
