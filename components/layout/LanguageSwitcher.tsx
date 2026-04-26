"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter, type Locale } from "@/i18n/routing";
import { Languages, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const languages: { code: Locale; name: string }[] = [
    { code: "en", name: "English" },
    { code: "ar", name: "العربية" },
    { code: "fr", name: "Français" },
    { code: "nl", name: "Nederlands" },
    { code: "zh", name: "中文" },
    { code: "it", name: "Italiano" },
    { code: "es", name: "Español" },
    { code: "de", name: "Deutsch" },
  ];

  const currentLanguage = languages.find(l => l.code === locale)?.name || locale;

  const onLanguageChange = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center justify-between gap-3 h-12 min-w-[150px] px-4 text-lg font-medium bg-zinc-100 dark:bg-zinc-800 border border-black rounded-lg transition-colors outline-none cursor-pointer">
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5" />
          <span className="capitalize">{currentLanguage}</span>
        </div>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            className={`cursor-pointer text-lg py-2 ${locale === lang.code ? "font-bold bg-accent" : ""}`}
            onClick={() => onLanguageChange(lang.code)}
          >
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
