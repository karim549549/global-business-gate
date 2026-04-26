import * as React from "react"
import { Button, type buttonVariants } from "./button"
import { type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export interface AppButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  text: string
  hoverMode?: "mode-1" | "none"
}

const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(
  ({ className, variant, size, text, hoverMode = "none", ...props }, ref) => {
    const hoverClasses = {
      "mode-1": "hover:bg-primary hover:text-white transition-all duration-300",
      "none": "",
    }

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(hoverMode !== "none" && hoverClasses[hoverMode], className)}
        {...props}
      >
        {text}
      </Button>
    )
  }
)
AppButton.displayName = "AppButton"

export { AppButton }
