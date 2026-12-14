import type React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import CheckIcon from "../assets/icons/check.svg?react";
import Skeleton from "./skeleton";

export const inputCheckboxWrapperVariants = cva(
  "inline-flex items-center justify-center relative group",
);

export const inputCheckboxVariants = cva(
  `
    appearance-none flex items-center peer justify-center
    transition overflow-hidden cursor-pointer
  `,
  {
    variants: {
      variant: {
        none: "",
        default: `
          border-2 border-solid border-green-base
          hover:border-green-dark
          hover:bg-green-dark/20
          checked:border-green-base
          checked:bg-green-base
          group-hover:checked:border-green-dark
          group-hover:bg-green-dark
        `,
      },
      size: {
        md: "w-5 h-5 rounded-md",
      },
      disabled: {
        true: "pointer-events-none opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
      variant: "default",
    },
  },
);

export const inputCheckboxIconVariants = cva(
  `
    absolute top-1/2 -translate-y-1/2
    hidden peer-checked:block fill-white
  `,
  {
    variants: {
      size: {
        md: "w-3 h-3",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

interface InputCheckboxProps
  extends
    VariantProps<typeof inputCheckboxVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  loading?: boolean;
  disabled?: boolean;
}

export type InputCheckboxVariantsProps = VariantProps<
  typeof inputCheckboxVariants
>;

export default function InputCheckBox({
  size,
  variant,
  disabled,
  className,
  loading,
  ...props
}: InputCheckboxProps) {
  if (loading) {
    return (
      <Skeleton
        rounded="sm"
        className={inputCheckboxVariants({
          variant: "none",
          size,
          className,
        })}
      />
    );
  }

  return (
    <label className={inputCheckboxWrapperVariants()}>
      <input
        type="checkbox"
        className={inputCheckboxVariants({
          variant,
          size,
          disabled,
          className,
        })}
        disabled={disabled}
        {...props}
      />

      <Icon svg={CheckIcon} className={inputCheckboxIconVariants({ size })} />
    </label>
  );
}
