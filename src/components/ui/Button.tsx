import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  brand: "bg-brand text-white hover:bg-brand-deep",
  white: "bg-white text-brand-deep hover:bg-brand-soft",
  outline: "border-[1.5px] border-current hover:bg-white/15",
  cart: "bg-cart text-white hover:bg-cart-deep",
  line: "border border-[#c9d1e0] bg-paper text-brand hover:border-brand hover:bg-brand-soft",
  soft: "bg-brand-soft text-brand-deep hover:bg-line",
} as const;

interface ButtonStyle {
  variant?: keyof typeof variants;
  className?: string;
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-center text-[15px] font-semibold leading-tight transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55";

export function Button({
  variant = "brand",
  className,
  ...props
}: ButtonStyle & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, variants[variant], className)} {...props} />;
}

export function ButtonLink({
  variant = "brand",
  className,
  ...props
}: ButtonStyle & React.ComponentProps<typeof Link>) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
