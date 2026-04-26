import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowButton } from "./arrow-button";

export interface AppCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  image: string;
}

const AppCard = React.forwardRef<HTMLDivElement, AppCardProps>(
  ({ className, title, image, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full aspect-[2/3] bg-[#D32D27] rounded-[2.5rem] shadow-xl hover:shadow-2xl overflow-hidden cursor-pointer group transition-all duration-300",
          className,
        )}
        {...props}
      >
        <div className="absolute top-0 left-0 w-[90%] aspect-square bg-[#E53838] rounded-tl-[2.5rem] rounded-br-full z-0 origin-top-left transition-transform duration-700 group-hover:scale-105" />

        <div className="absolute top-0 left-0 w-[80%] aspect-square rounded-tl-[2.5rem] rounded-br-full overflow-hidden z-10 bg-zinc-200 origin-top-left transition-transform duration-700 group-hover:scale-[1.02]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4 z-20">
          <h3 className="flex-1 text-2xl sm:text-3xl  text-[#0f172a] dark:text-white leading-snug tracking-tight pr-2">
            {title}
          </h3>
          <ArrowButton className="h-12 w-12 shrink-0 shadow-md group-hover:shadow-lg border-none" />
        </div>
      </div>
    );
  },
);
AppCard.displayName = "AppCard";

export { AppCard };
