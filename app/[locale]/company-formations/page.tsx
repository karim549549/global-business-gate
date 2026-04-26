import { useTranslations } from "next-intl";

export default function CompanyFormationsPage() {
  const t = useTranslations("Navbar");
  return (
    <div className="flex flex-1 items-center justify-center p-8 bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <h1 className="text-4xl font-bold">{t("companyFormations")}</h1>
    </div>
  );
}
