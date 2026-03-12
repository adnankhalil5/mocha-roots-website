import { twMerge } from "tailwind-merge";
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
        className={twMerge(
          clsx(
            "px-8 py-3 rounded-full font-semibold transition-all duration-300 uppercase tracking-wider text-sm relative overflow-hidden group",
            variant === "primary"
              ? "bg-[#2b1810] text-white hover:bg-[#8B4513]"
              : "border-2 border-[#2b1810] text-[#2b1810] hover:bg-[#2b1810] hover:text-white",
            className
          )
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">{props.children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
