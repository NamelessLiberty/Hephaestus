import * as React from "react";

import { cn } from "../../lib/utils";

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

export function AspectRatio({
  ratio = 1,
  className,
  style,
  children,
  ...props
}: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{
        aspectRatio: String(ratio),
        ...style,
      }}
      className={cn("relative w-full overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
}
