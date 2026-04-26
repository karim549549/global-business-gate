"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/app-button";

export default function LandingHero() {
  const tl = useTranslations("Landing");

  return (
    <section className="relative w-full h-[calc(100vh-128px)] p-1 sm:p-2 lg:p-3 bg-white">
      <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] shadow-2xl">
        <Image
          src="/assets/images/landing-image.webp"
          alt="Global Business Gate Landing"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay to ensure text is readable */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center px-12 sm:px-64 lg:px-80">
          <div className="max-w-4xl flex flex-col items-start gap-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.2] tracking-tight text-left">
              <span className="block">{tl("startAnd")}</span>
              <span className="block">{tl("growSmart")}</span>
            </h1>

            <AppButton
              text={tl("freeConsultation")}
              variant="red"
              size="2xl"
              hoverMode="mode-1"
              className="font-black px-12"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
