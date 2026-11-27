"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface RadialGlowButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
  variant?: "default" | "dark";
}

export function RadialGlowButton({
  children = "Get Extension",
  variant = "default",
  className,
  ...props
}: RadialGlowButtonProps) {
  return (
    <a
      className={cn("rg-button", variant === "dark" && "rg-button--dark", className)}
      {...props}
    >
      <span className="rg-shine" aria-hidden="true">
        <span />
      </span>
      <span className="rg-bg" aria-hidden="true" />
      <span className="rg-label">{children}</span>
    </a>
  );
}

export default RadialGlowButton;
