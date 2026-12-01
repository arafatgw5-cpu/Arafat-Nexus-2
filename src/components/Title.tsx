import type * as React from "react";
import { cn } from "@/lib/utils";

interface TitleProps {
  children: React.ReactNode;
  className?: string;
}

const Title = ({ children, className }: TitleProps) => {
  return (
    <h2
      className={cn(
        "mb-4 text-xl font-bold text-[var(--color-primary)]",
        className
      )}
    >
      {children}
    </h2>
  );
};

export default Title;
