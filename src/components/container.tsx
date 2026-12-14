import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const ContainerVariants = cva("mx-auto", {
  variants: {
    size: {
      md: "w-[31.rem] px-2",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface ContainerProps
  extends VariantProps<typeof ContainerVariants>, React.ComponentProps<"div"> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Container({
  as = "div",
  size,
  children,
  className,
  ...props
}: ContainerProps) {
  return React.createElement(
    as,
    {
      className: ContainerVariants({ size: "md", className }),
      ...props,
    },
    children,
  );
}
