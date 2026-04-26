"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { AppButton } from "@/components/ui/app-button";

export default function LandingHero() {
  const tl = useTranslations("Landing");

  return (
    <section className="relative w-full h-[calc(100vh-128px)] p-1 sm:p-2 lg:p-3 bg-white">
      <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] shadow-2xl">
        {/* Background image + overlay — fade in */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Image
            src="/assets/images/landing-image.webp"
            alt="Global Business Gate Landing"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center px-12 sm:px-64 lg:px-80">
          <div className="max-w-4xl flex flex-col items-start gap-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.2] tracking-tight text-left">
              {/* First line — comes in quicker */}
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              >
                {tl("startAnd")}
              </motion.span>
              {/* Second line — slower, more delay */}
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
              >
                {tl("growSmart")}
              </motion.span>
            </h1>

            {/* Button — arrives last */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
            >
              <AppButton
                text={tl("freeConsultation")}
                variant="red"
                size="2xl"
                hoverMode="mode-1"
                className="font-black px-12"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
