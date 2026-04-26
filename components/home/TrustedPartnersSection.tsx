"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { SectionTag } from "@/components/ui/section-tag";
import { AppButton } from "@/components/ui/app-button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0 },
};

export default function TrustedPartnersSection() {
  const ts = useTranslations("TrustedPartners");

  return (
    <section className="w-full bg-[#f5f5f0] pt-12 lg:pt-16 pb-20 px-8 sm:px-12 lg:px-16">
      <div className="max-w-screen-2xl mx-auto flex flex-col gap-20">
        <div className="flex flex-col gap-6">
          <SectionTag variant="light">{ts("tag")}</SectionTag>
          <h2 className="text-4xl sm:text-5xl text-[#0a2342] leading-tight tracking-tight">
            {ts.rich("title", {
              red: (chunks) => <span className="text-[#D32D27]">{chunks}</span>,
            })}
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {/* Left — image card */}
          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative rounded-2xl overflow-hidden min-h-[600px] lg:min-h-0"
          >
            <Image
              src="/assets/images/partners-min.jpg"
              alt="Our Partners"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Right — red content card */}
          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[#D32D27] rounded-2xl p-10 flex flex-col justify-between min-h-[600px]"
          >
            <div className="flex flex-col gap-4">
              <SectionTag variant="light">{ts("cardTag")}</SectionTag>
              <h3 className="text-3xl sm:text-4xl text-[#0a2342] font-semibold leading-tight tracking-tight">
                {ts("cardTitle")}
              </h3>
            </div>
            <div className="flex flex-col gap-8">
              <p className="text-[#0a2342] text-xl leading-relaxed">
                {ts("cardDesc")}
              </p>
              <AppButton
                text={ts("freeConsultation")}
                size="2xl"
                variant="white"
                hoverMode="mode-1"
                className="w-fit cursor-pointer"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
