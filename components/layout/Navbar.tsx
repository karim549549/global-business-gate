"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { ChevronDown } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import ContactSheet from "./ContactSheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();

  const navItems = [
    { label: t("home"), href: "/" },
    {
      label: t("companyFormations"),
      href: "/company-formations",
      hasDropdown: true,
    },
    { label: t("insights"), href: "/insights" },
    { label: t("about"), href: "/about" },
    { label: t("contactUs"), href: "/contact" },
  ];

  return (
    <nav className="w-full  backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-black/95 dark:supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center transition-opacity hover:opacity-90 cursor-pointer"
        >
          <Image
            src="/assets/images/logo.webp"
            alt="Global Business Gate"
            width={240}
            height={96}
            className="h-24 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 items-center justify-center gap-10 lg:flex">
          <div className="flex items-center gap-8 h-20">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              const linkContent = (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-1 h-full text-[22px] transition-colors hover:text-red-600 dark:hover:text-red-500 cursor-pointer ${
                    isActive
                      ? "text-primary after:w-full"
                      : "text-zinc-500 dark:text-zinc-400 after:w-0 hover:after:w-full"
                  } after:absolute after:top-0 after:left-0 after:h-[1px] after:bg-primary after:transition-all after:duration-300`}
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className="h-5 w-5 transition-transform group-hover:rotate-180" />
                  )}
                </Link>
              );

              if (item.hasDropdown) {
                return (
                  <DropdownMenu key={item.href}>
                    <DropdownMenuTrigger className="h-full outline-none">
                      {linkContent}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                      <DropdownMenuItem className="cursor-pointer text-lg py-3">
                        <Link href="/company-formations/uae" className="w-full">
                          UAE Formation
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer text-lg py-3">
                        <Link
                          href="/company-formations/kuwait"
                          className="w-full"
                        >
                          Kuwait Formation
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer text-lg py-3">
                        <Link
                          href="/company-formations/offshore"
                          className="w-full"
                        >
                          Offshore Companies
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              return linkContent;
            })}
          </div>
        </div>
        {/* Right Section (Switcher & Burger) */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ContactSheet />
        </div>
      </div>
    </nav>
  );
}
