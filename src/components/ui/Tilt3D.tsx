"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Tilt3DProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTilt?: number;
  perspective?: number;
  glare?: boolean;
}

/**
 * Subtle hardware-accelerated 3D perspective tilt wrapper for existing media
 * frames and focal cards. Automatically respects prefers-reduced-motion and
 * coarse (touch) pointers so mobile ergonomics remain undisturbed.
 */
export function Tilt3D({
  children,
  className,
  maxTilt = 5,
  perspective = 1100,
  glare = true,
  ...props
}: Tilt3DProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [transform, setTransform] = React.useState(
    `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
  );
  const [glarePos, setGlarePos] = React.useState({ x: 50, y: 50, opacity: 0 });
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabled(!reduced && finePointer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - y) * (maxTilt * 2);

    setTransform(
      `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`,
    );
    if (glare) {
      setGlarePos({ x: x * 100, y: y * 100, opacity: 1 });
    }
  };

  const handleMouseLeave = () => {
    setTransform(
      `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: enabled ? transform : undefined,
        transformStyle: "preserve-3d",
        transition:
          glarePos.opacity > 0
            ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn("relative will-change-transform", className)}
      {...props}
    >
      {children}
      {glare && enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity * 0.22,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.85), rgba(229, 139, 112, 0.14) 36%, transparent 68%)`,
          }}
        />
      )}
    </div>
  );
}
