import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PlansClient } from "@/components/super-admin/plans-client";

export default async function SuperAdminPlansPage({
  params,
}: PageProps<"/[locale]/plans">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return <PlansClient locale={locale} dict={dict} />;
}
