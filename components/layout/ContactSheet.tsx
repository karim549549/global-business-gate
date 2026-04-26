"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { ArrowButton } from "@/components/ui/arrow-button";

export default function ContactSheet() {
  const tc = useTranslations("Contact");

  return (
    <Sheet>
      <SheetTrigger className="flex items-center justify-center h-12 w-12 bg-primary text-white hover:opacity-90 rounded-full transition-all outline-none cursor-pointer shadow-md">
        <Menu className="h-7 w-7" />
        <span className="sr-only">Toggle menu</span>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[350px] sm:w-[500px] p-0 overflow-y-auto"
      >
        <div className="flex flex-col h-full">
          {/* Sheet Image */}
          <div
            className="relative w-full h-80 overflow-hidden"
            style={{
              clipPath:
                'path("M0,0 L500,0 L500,320 C500,320 400,280 250,280 C100,280 0,320 0,320 Z")',
            }}
          >
            <Image
              src="/assets/images/contact-sheet.webp"
              alt="Contact Global Business Gate"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col flex-1 px-8 py-12">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-8">
                {/* Heading */}
                <h3 className="text-3xl font-bold text-zinc-900 dark:text-white">
                  {tc("title")}
                </h3>

                <div className="flex flex-col gap-8">
                  {/* Addresses Link */}
                  <a
                    href="https://maps.app.goo.gl/g7UcF1B32wgZwtFC6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors cursor-pointer leading-relaxed"
                  >
                    <span className="block mb-2">{tc("dubai")}</span>
                    <span className="block">{tc("kuwait")}</span>
                  </a>

                  {/* Email Link */}
                  <a
                    href={`mailto:${tc("email")}?subject=Hello`}
                    className="text-xl font-bold text-zinc-900 dark:text-white hover:text-primary transition-colors cursor-pointer break-all"
                  >
                    {tc("email")}
                  </a>

                  {/* Phone Link */}
                  <a
                    href={`tel:${tc("phone").replace(/\s/g, "")}`}
                    className="text-2xl font-black text-zinc-900 dark:text-white hover:text-primary transition-colors cursor-pointer"
                  >
                    {tc("phone")}
                  </a>

                  {/* Get in Touch Button */}
                  <div className="pt-4">
                    <Link href="/contact" className="cursor-pointer">
                      <ArrowButton 
                        text={tc("getInTouch")} 
                        size="xl" 
                        className="w-full"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

