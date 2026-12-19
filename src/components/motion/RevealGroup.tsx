"use client";
import { Children, isValidElement } from "react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function RevealGroup({
  children,
  className,
  delay = 0,
  itemClassName,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  itemClassName?: string;
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) =>
        isValidElement(child) ? (
          <Reveal
            key={child.key ?? index}
            order={index}
            delay={delay}
            className={itemClassName}
          >
            {child}
          </Reveal>
        ) : (
          child
        ),
      )}
    </div>
  );
}
