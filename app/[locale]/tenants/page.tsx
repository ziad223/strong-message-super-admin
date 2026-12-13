import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { TenantsClient } from "@/components/super-admin/tenants-client";

export default async function SuperAdminTenantsPage({
  params,
}: PageProps<"/[locale]/tenants">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <TenantsClient locale={locale} dict={dict} />;
}
