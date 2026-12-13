import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SuperSetupClient } from "@/components/super-admin/super-auth-client";

export default async function SuperAdminSetupPage({
  params,
}: PageProps<"/[locale]/setup">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SuperSetupClient locale={locale} />;
}
