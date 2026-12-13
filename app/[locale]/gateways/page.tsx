import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { GatewaysClient } from "@/components/super-admin/gateways-client";

export default async function SuperAdminGatewaysPage({
  params,
}: PageProps<"/[locale]/gateways">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <GatewaysClient locale={locale} dict={dict} />;
}
