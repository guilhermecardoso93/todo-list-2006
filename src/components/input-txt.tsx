import React from "react";
import { cva, cx, type VariantProps } from "class-variance-authority";

export const inputTextVariants = cva(
  "border-b border-solid focus:border-pink-base bg-transparent outline-none",
  {
    variants: {
      size: {
        md: "pb-2 px-2",
      },
      disabled: {
        true: "pointer-events-none opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

interface InputTextProps
  extends
    VariantProps<typeof inputTextVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  disabled?: boolean;
}

export default function InputText({
  size,
  disabled,
  className,
  ...props
}: InputTextProps) {
  return (
    <input
      className={cx(inputTextVariants({ size, disabled }), className)}
      disabled={disabled}
      {...props}
    />
  );
}
