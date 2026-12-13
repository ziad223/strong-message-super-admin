import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { AuditClient } from "@/components/super-admin/audit-client";

export default async function SuperAdminAuditPage({
  params,
}: PageProps<"/[locale]/audit">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <AuditClient locale={locale} dict={dict} />;
}
