import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionTagVariants = cva(
  "w-fit inline-block rounded-full border tracking-widest uppercase font-bold",
  {
    variants: {
      variant: {
        dark: "border-white/30 bg-white/5 text-white",
        light: "border-[#0a2342]/20 bg-transparent text-[#0a2342]",
      },
      size: {
        sm: "px-6 py-2 text-sm",
        md: "px-8 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "sm",
    },
  }
);

interface SectionTagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof sectionTagVariants> {}

function SectionTag({ className, variant, size, ...props }: SectionTagProps) {
  return (
    <span
      className={cn(sectionTagVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { SectionTag };
