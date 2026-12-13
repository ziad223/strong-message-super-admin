import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SuperForgotPasswordClient } from "@/components/super-admin/super-auth-client";

export default async function SuperAdminForgotPasswordPage({
  params,
}: PageProps<"/[locale]/forgot-password">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SuperForgotPasswordClient locale={locale} />;
}
