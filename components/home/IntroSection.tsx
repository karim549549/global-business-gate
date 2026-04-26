"use client";

import { useTranslations } from "next-intl";

export default function IntroSection() {
  const ti = useTranslations("Intro");

  return (
    <section className="py-24 px-4 sm:px-8 lg:px-12 bg-white flex justify-center">
      <div className="max-w-5xl w-full flex flex-col items-center text-center gap-6">
        <header>
          <span className="inline-block px-6 py-2 rounded-full border border-primary text-primary font-bold text-sm tracking-widest uppercase">
            {ti("title")}
          </span>
        </header>
        <p className="text-xl sm:text-2xl lg:text-3xl text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-4xl">
          {ti("description")}
        </p>
      </div>
    </section>
  );
}
