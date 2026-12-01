import type * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Container = ({
  children,
  className,
  style,
  ...props
}: ContainerProps) => {
  return (
    <div
      style={{ color: "var(--color-text)", ...style }}
      className={cn("max-w-6xl mx-auto px-4", className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
