"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { AppCard } from "@/components/ui/app-card";
import { SectionTag } from "@/components/ui/section-tag";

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

export default function ServicesSection() {
  const ts = useTranslations("Services");

  const services = [
    { id: "s1", image: "/assets/images/UAT.jpg" },
    { id: "s2", image: "/assets/images/UAT.jpg" },
    { id: "s3", image: "/assets/images/UAT.jpg" },
    { id: "s4", image: "/assets/images/UAT.jpg" },
  ];

  return (
    <section className="w-full p-1 bg-white">
      <div className="w-full rounded-[2.5rem] bg-[#0a2342] py-20 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[95%] mx-auto flex flex-col gap-16">
          <div className="flex flex-col items-start gap-4">
            <SectionTag variant="dark" className="text-xs uppercase tracking-[0.2em] font-medium opacity-80">
              {ts("tag")}
            </SectionTag>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight text-left max-w-4xl">
              {ts.rich("title", {
                global: (chunks) => (
                  <span className="text-[#D32D27]">{chunks}</span>
                ),
                br: () => <br />,
                break: () => <br />,
              })}
            </h2>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="flex justify-center"
              >
                <AppCard
                  title={ts(`items.${service.id}.title`)}
                  image={service.image}
                  className="max-w-none w-full"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
