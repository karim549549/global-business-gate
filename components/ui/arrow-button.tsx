import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, type buttonVariants } from "./button"
import { type VariantProps } from "class-variance-authority"

export interface ArrowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  text?: string
}

const ArrowButton = React.forwardRef<HTMLButtonElement, ArrowButtonProps>(
  ({ className, variant, size, text, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "group flex items-center justify-center bg-slate-200 hover:bg-[#D32D27] text-slate-900 hover:text-white transition-all duration-300 rounded-full cursor-pointer border-none shadow-none",
          className
        )}
        {...props}
      >
        {text && <span className="mr-2 font-medium">{text}</span>}
        <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Button>
    )
  }
)
ArrowButton.displayName = "ArrowButton"

export { ArrowButton }
