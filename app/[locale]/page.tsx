import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SuperOverviewClient } from "@/components/super-admin/overview-client";

export default async function SuperAdminOverviewPage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <SuperOverviewClient locale={locale} dict={dict} />;
}
