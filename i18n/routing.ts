import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  locales: ['en', 'fr', 'nl', 'zh', 'ar', 'it', 'es', 'de'] as const,
  defaultLocale: 'en'
});

export type Locale = (typeof routing.locales)[number];
 
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
