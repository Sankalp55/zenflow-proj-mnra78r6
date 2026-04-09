import * as React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Minimal, build-safe 3D card effect primitives.
 * Many UI kits export these names; this file ensures they exist.
 */
export function CardContainer({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ perspective: "1000px" }}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ transformStyle: "preserve-3d" }}
      {...props}
    />
  );
}

export type CardItemProps = DivProps & {
  translateZ?: number | string;
  rotateX?: number | string;
  rotateY?: number | string;
};

export function CardItem({
  className,
  translateZ,
  rotateX,
  rotateY,
  style,
  ...props
}: CardItemProps) {
  const tz =
    typeof translateZ === "number" ? `${translateZ}px` : translateZ ?? "0px";
  const rx =
    typeof rotateX === "number" ? `${rotateX}deg` : rotateX ?? "0deg";
  const ry =
    typeof rotateY === "number" ? `${rotateY}deg` : rotateY ?? "0deg";

  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${tz}) rotateX(${rx}) rotateY(${ry})`,
        transformStyle: "preserve-3d",
        ...style,
      }}
      {...props}
    />
  );
}
