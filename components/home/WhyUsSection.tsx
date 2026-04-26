"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "motion/react";
import { Asterisk } from "lucide-react";
import { SectionTag } from "@/components/ui/section-tag";
import { AppButton } from "@/components/ui/app-button";

type Phase = "typing" | "holding" | "deleting";

function TypewriterText({ texts }: { texts: string[] }) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const current = texts[index];
    let t: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayed.length < current.length) {
        t = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          80,
        );
      } else {
        t = setTimeout(() => setPhase("deleting"), 1800);
      }
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      } else {
        t = setTimeout(() => {
          setIndex((i) => (i + 1) % texts.length);
          setPhase("typing");
        }, 0);
      }
    }

    return () => clearTimeout(t);
  }, [displayed, phase, index, texts]);

  return (
    <span className="text-[#D32D27] inline-flex items-center gap-1 mt-1">
      <span>{displayed}</span>
      <span className="inline-block w-0.5 h-[0.9em] bg-[#D32D27] animate-pulse" />
    </span>
  );
}

export default function WhyUsSection() {
  const ts = useTranslations("WhyUs");
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], ["-12vh", "12vh"]);

  const cyclingTexts = [
    ts("cycle1"),
    ts("cycle2"),
    ts("cycle3"),
    ts("cycle4"),
  ];

  return (
    <section ref={sectionRef} className="relative min-h-[200vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center px-8 sm:px-12 lg:px-16">
        <Image
          src="/assets/images/why-us.jpg"
          alt="Why Us background"
          fill
          className="object-cover"
          priority
        />

        <div className="relative z-10 max-w-screen-2xl mx-auto w-full">
          <motion.div
            style={{ y: cardY }}
            className="max-w-[780px] bg-white/80 backdrop-blur-md rounded-3xl p-8 flex flex-col gap-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <SectionTag variant="light">{ts("tag")}</SectionTag>
              <div className="w-12 h-12 rounded-full bg-[#D32D27] flex items-center justify-center shrink-0">
                <Asterisk className="w-6 h-6 text-white" />
              </div>
            </div>

            <h2 className="text-4xl sm:text-6xl text-[#0a2342] leading-tight tracking-tight">
              {ts("title")}
              <br />
              <TypewriterText texts={cyclingTexts} />
            </h2>

            <div className="flex items-center justify-between gap-6">
              <p className="text-lg text-[#0a2342]/60 leading-relaxed">
                {ts("subtitle")}
              </p>
              <AppButton
                text={ts("scheduleCall")}
                size="2xl"
                className="bg-[#0a2342] text-white hover:bg-[#0a2342]/90 shrink-0"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
