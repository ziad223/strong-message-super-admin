import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { WebsiteControlClient } from "@/components/super-admin/website-control-client";

export default async function SuperAdminWebsitePage({
  params,
}: PageProps<"/[locale]/website">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <WebsiteControlClient locale={locale} />;
}
