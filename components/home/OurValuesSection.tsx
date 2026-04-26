"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Star,
  Briefcase,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SectionTag } from "@/components/ui/section-tag";

const icons: LucideIcon[] = [ShieldCheck, Star, Briefcase, TrendingUp];
const valueIds = ["v1", "v2", "v3", "v4"] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0 },
};

export default function OurValuesSection() {
  const ts = useTranslations("OurValues");

  return (
    <section className="w-full bg-[#f5f5f0] py-20 px-8 sm:px-12 lg:px-16">
      <div className="max-w-screen-2xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionTag variant="light">{ts("tag")}</SectionTag>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-[#0a2342] leading-tight tracking-tight max-w-3xl">
            {ts.rich("title", {
              red: (chunks) => <span className="text-[#D32D27]">{chunks}</span>,
            })}
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {valueIds.map((id, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={id}
                variants={cardVariants}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
              >
                <div className="p-6 pb-36">
                  <div className="w-20 h-20 rounded-full bg-[#0a2342] flex items-center justify-center">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="mx-3 mb-3 rounded-xl bg-[#f2ede5] p-6 flex flex-col gap-4 flex-1">
                  <h3 className="text-3xl text-[#0a2342]">
                    {ts(`${id}.title`)}
                  </h3>
                  <p className="text-xl text-[#0a2342]/60 leading-relaxed">
                    {ts(`${id}.desc`)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
