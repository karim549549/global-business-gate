"use client";

import { useTranslations } from "next-intl";
import { AppCard } from "@/components/ui/app-card";
import { SectionTag } from "@/components/ui/section-tag";

export default function ServicesSection() {
  const ts = useTranslations("Services");

  const services = [
    { id: "s1", image: "/assets/images/UAT.jpg" },
    { id: "s2", image: "/assets/images/UAT.jpg" },
    { id: "s3", image: "/assets/images/UAT.jpg" },
    { id: "s4", image: "/assets/images/UAT.jpg" },
  ];

  return (
    <section className="w-full p-3 bg-white">
      <div className="w-full rounded-[2.5rem] bg-[#0a2342] py-16 px-8 sm:px-12 lg:px-16">
        <div className="max-w-screen-2xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <SectionTag variant="dark">{ts("tag")}</SectionTag>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
              {ts.rich("title", {
                global: (chunks) => (
                  <span className="text-[#D32D27]">{chunks}</span>
                ),
                br: () => <br />,
                break: () => <br />,
              })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <AppCard
                key={service.id}
                title={ts(`items.${service.id}.title`)}
                image={service.image}
                className="max-w-none"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
