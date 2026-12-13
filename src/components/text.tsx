import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("font-sans text-gray-300", {
  variants: {
    variant: {
      "body-sm-bold": "text-sm leading-5 font-semibold",
      "body-md": "text-base leading-6 font-normal",
      "body-md-bold": "text-base leading-6 font-semibold",
    },
  },
  defaultVariants: {
    variant: "body-md",
  },
});

type TextProps = VariantProps<typeof textVariants> & {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
};

export default function Text({
  as = "span",
  variant,
  className,
  children,
  ...props
}: TextProps & React.HTMLAttributes<HTMLElement>) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children,
  );
}
