import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ArrowButton } from "./arrow-button"

export interface AppCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  image: string
}

const AppCard = React.forwardRef<HTMLDivElement, AppCardProps>(
  ({ className, title, description, image, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col bg-[#D32D27] rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer relative h-[600px] w-full max-w-[450px] overflow-hidden",
          className
        )}
        {...props}
      >
        {/* Lighter red background perfect-circle accent behind the image */}
        <div className="absolute top-0 left-0 w-[90%] aspect-square bg-[#E53838] rounded-br-full rounded-tl-[2.5rem] z-0 transition-transform duration-700 group-hover:scale-105 origin-top-left" />

        {/* Top Image Container */}
        <div className="absolute top-0 left-0 w-[80%] aspect-square rounded-br-full rounded-tl-[2.5rem] overflow-hidden z-10 bg-zinc-200 transition-transform duration-700 group-hover:scale-[1.02] origin-top-left">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 450px) 100vw, 450px"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Bottom Text & Button Section */}
        <div className="absolute bottom-0 left-0 right-0 p-8 pb-10 flex items-end justify-between gap-4 z-20">
          <div className="flex flex-col gap-2 flex-1 mb-1">
            <h3 className="text-[28px] font-bold text-[#0f172a] dark:text-white leading-[1.2] tracking-tight pr-4 transition-colors duration-300">
              {title}
            </h3>
            {/* The description is hidden to match the target visual, but kept in DOM */}
            {description && (
              <p className="text-sm text-white/80 line-clamp-2 hidden">
                {description}
              </p>
            )}
          </div>

          {/* Right Arrow Button */}
          <ArrowButton
            className="h-16 w-16 shrink-0 shadow-md group-hover:bg-primary group-hover:text-white transition-colors duration-300 border-none"
          />
        </div>
      </div>
    )
  }
)
AppCard.displayName = "AppCard"

export { AppCard }
