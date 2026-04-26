"use client";

import { useTranslations } from "next-intl";
import { SectionTag } from "@/components/ui/section-tag";
import { AppButton } from "@/components/ui/app-button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

export default function WhoWeAreSection() {
  const ts = useTranslations("WhoWeAre");

  const tabs = ["01", "02", "03"] as const;

  return (
    <section className="w-full bg-[#f5f5f0] py-20 px-8 sm:px-12 lg:px-16">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <SectionTag variant="light">{ts("tag")}</SectionTag>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0a2342] leading-tight tracking-tight">
            {ts.rich("title", {
              red: (chunks) => (
                <span className="text-[#D32D27]">{chunks}</span>
              ),
            })}
          </h2>
          <AppButton
            text={ts("learnMore")}
            size="2xl"
            className="w-fit bg-[#0a2342] hover:bg-[#0a2342]/90 text-white"
          />
        </div>

        {/* Right */}
        <div className="flex flex-col gap-6">
          <Tabs defaultValue="03">
            <TabsList className="!h-auto gap-4 p-0 bg-transparent">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className="!h-auto px-5 py-2 text-xl font-semibold cursor-pointer border border-[#0a2342]/20 rounded-lg after:!hidden data-active:border-[#D32D27] data-active:!bg-transparent data-active:!text-inherit"
                >
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map((t) => (
              <TabsContent key={t} value={t} className="mt-6">
                <p className="text-xl text-[#0a2342]/70 leading-relaxed">
                  {ts(`tab${t}`)}
                </p>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
