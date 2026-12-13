import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SuperLoginClient } from "@/components/super-admin/super-auth-client";

export default async function SuperAdminLoginPage({
  params,
}: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SuperLoginClient locale={locale} />;
}
