import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-secondary text-white hover:bg-secondary-700 shadow-sm hover:shadow-md",
        solar:
          "bg-accent text-primary font-bold hover:bg-accent-dark shadow-md hover:shadow-lg",
        forest:
          "bg-primary text-white hover:bg-primary-light shadow-sm hover:shadow-md",
        outline:
          "border-2 border-primary/30 bg-white text-primary hover:bg-primary hover:text-white hover:border-primary shadow-sm",
        outlineLight:
          "border border-white/55 bg-primary/55 text-white backdrop-blur-md hover:bg-white hover:text-primary hover:border-white shadow-sm",
        ghost: "text-primary hover:bg-primary/10",
      },
      size: {
        sm: "h-10 px-4 text-xs sm:text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
