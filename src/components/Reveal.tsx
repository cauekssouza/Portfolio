import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  threshold?: number;
}

const hiddenTransformByDirection: Record<
  NonNullable<RevealProps["direction"]>,
  string
> = {
  up: "translate-y-6",
  left: "-translate-x-5",
  right: "translate-x-5",
  none: "",
};

const Reveal = ({
  children,
  className,
  delay = 0,
  direction = "up",
  threshold = 0.12,
}: RevealProps) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0"
          : cn("opacity-0", hiddenTransformByDirection[direction]),
        className
      )}
    >
      {children}
    </div>
  );
};

export default Reveal;
