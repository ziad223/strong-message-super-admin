import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { TenantProfileClient } from "@/components/super-admin/tenant-profile-client";

export function generateStaticParams() {
  const ids = ["t-101", "t-102", "t-103", "t-104"];
  return LOCALES.flatMap((locale) => ids.map((id) => ({ locale, id })));
}

export default async function TenantProfilePage({
  params,
}: PageProps<"/[locale]/tenants/[id]">) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  return <TenantProfileClient locale={locale} tenantId={id} />;
}
