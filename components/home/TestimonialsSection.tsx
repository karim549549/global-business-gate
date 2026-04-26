"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { SectionTag } from "@/components/ui/section-tag";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote:
      "Compliance handled thoroughly. Output aligned with brief. Global Business Gates delivered exactly what we needed without any surprises.",
    name: "Khalid Al-Harbi",
    title: "CEO",
  },
  {
    quote:
      "Setting up in Kuwait was a complex process, but the team guided us every step of the way. I couldn't recommend them more highly.",
    name: "Sarah Mitchell",
    title: "Founder, Greenfield Exports",
  },
  {
    quote:
      "Their deep knowledge of Saudi regulations saved us months of work. Transparent, efficient, and always available when we needed them.",
    name: "Mohammed Al-Ghamdi",
    title: "Director, Gulf Industries Co.",
  },
  {
    quote:
      "Professional and results-driven. They handled our UAE formation end-to-end and we were operational ahead of schedule.",
    name: "Elena Kovacs",
    title: "COO, EuroGulf Trading",
  },
];

export default function TestimonialsSection() {
  const ts = useTranslations("Testimonials");
  const [api, setApi] = useState<CarouselApi>();

  return (
    <section className="w-full bg-white pt-20 px-8 sm:px-12 lg:px-16 overflow-visible relative z-10">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div className="flex flex-col gap-6 pt-6">
          <SectionTag variant="light">{ts("tag")}</SectionTag>
          <h2 className="text-4xl sm:text-5xl text-[#0a2342] leading-tight tracking-tight">
            {ts.rich("title", {
              red: (chunks) => <span className="text-[#D32D27]">{chunks}</span>,
            })}
          </h2>
        </div>

        {/* Right — Carousel, bleeds into next section on desktop */}
        <Carousel setApi={setApi} opts={{ loop: true }} className="lg:-mb-8">
          <CarouselContent>
            {testimonials.map((t, i) => (
              <CarouselItem key={i}>
                <div className="bg-[#f5f5f0] rounded-2xl p-8 flex flex-col gap-6 min-h-[480px]">
                  {/* Quote mark */}
                  <span className="text-[#0a2342] text-7xl font-serif leading-none select-none">
                    ❝
                  </span>

                  {/* Quote text */}
                  <p className="text-2xl text-[#0a2342] leading-relaxed flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Footer */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className=" text-[#0a2342] text-lg">{t.name}</p>
                      <p className="text-[#0a2342]/50 text-sm mt-0.5">
                        {t.title}
                      </p>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => api?.scrollPrev()}
                        className="w-16 h-16 rounded-full border border-[#0a2342]/20 flex items-center justify-center hover:bg-[#0a2342] hover:border-[#0a2342] group transition-colors duration-200 cursor-pointer"
                      >
                        <ArrowDownLeft className="w-6 h-6 text-[#0a2342] group-hover:text-white transition-colors duration-200" />
                      </button>
                      <button
                        onClick={() => api?.scrollNext()}
                        className="w-16 h-16 rounded-full border border-[#0a2342]/20 flex items-center justify-center hover:bg-[#0a2342] hover:border-[#0a2342] group transition-colors duration-200 cursor-pointer"
                      >
                        <ArrowUpRight className="w-6 h-6 text-[#0a2342] group-hover:text-white transition-colors duration-200" />
                      </button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
