import * as React from "react";

export type SparklesCoreProps = React.HTMLAttributes<HTMLDivElement> & {
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  className?: string;
  particleColor?: string;
};

/**
 * Lightweight fallback implementation.
 * Some templates expect `SparklesCore` from this path.
 */
export function SparklesCore({
  className,
  background,
  particleColor,
  ...props
}: SparklesCoreProps) {
  return (
    <div
      className={className}
      style={{
        background: background ?? "transparent",
        // subtle dotted pattern as a non-canvas fallback
        backgroundImage:
          particleColor
            ? `radial-gradient(${particleColor} 1px, transparent 1px)`
            : undefined,
        backgroundSize: particleColor ? "18px 18px" : undefined,
      }}
      {...props}
    />
  );
}

export default SparklesCore;
