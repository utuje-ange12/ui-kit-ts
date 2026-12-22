import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import clsx from "clsx";

type CardOwnProps<E extends ElementType> = {
  /** Element or component to render. Defaults to `div`. */
  as?: E;
  padding?: "none" | "md" | "lg";
  children: ReactNode;
};

export type CardProps<E extends ElementType = "div"> = CardOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof CardOwnProps<E>>;

export function Card<E extends ElementType = "div">({ as, padding = "md", children, className, ...rest }: CardProps<E>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={clsx("block rounded-xl border border-slate-200 bg-white", padding === "md" && "p-5", padding === "lg" && "p-8", className)} {...rest}>
      {children}
    </Component>
  );
}
