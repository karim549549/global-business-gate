"use client";

import { useTranslations } from "next-intl";
import { SectionTag } from "@/components/ui/section-tag";

export default function TrustedPartnersSection() {
  const ts = useTranslations("TrustedPartners");

  return (
    <section className="w-full bg-[#f5f5f0] pt-12 lg:pt-16 pb-20 px-8 sm:px-12 lg:px-16">
      <div className="max-w-screen-2xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionTag variant="light">{ts("tag")}</SectionTag>
          <h2 className="text-4xl sm:text-5xl  text-[#0a2342] leading-tight tracking-tight">
            {ts.rich("title", {
              red: (chunks) => <span className="text-[#D32D27]">{chunks}</span>,
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
