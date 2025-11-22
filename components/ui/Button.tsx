import clsx from "clsx";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "px-8 py-3 rounded-full font-semibold transition-all duration-300 uppercase tracking-wider text-sm relative overflow-hidden group",
          variant === "primary"
            ? "bg-[#C69C6D] text-[#2B1810] hover:bg-[#B08B5D]"
            : "border border-[#C69C6D] text-[#C69C6D] hover:bg-[#C69C6D] hover:text-[#2B1810]",
          className
        )}
        {...props}
      >
        <span className="relative z-10">{props.children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";

