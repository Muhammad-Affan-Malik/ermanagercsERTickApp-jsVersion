import * as React from "react";
import { cn } from "../../lib/utils";

export function ShinyText({ 
  children, 
  className, 
  speed = 5,
  disabled = false 
}) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={cn(
        "inline-block relative text-white",
        !disabled && "shiny-text-wrapper",
        className
      )}
      style={{
        "--animation-duration": disabled ? undefined : animationDuration,
      }}
    >
      {children}
    </span>
  );
}

