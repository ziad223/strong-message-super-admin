import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SuperUsersClient } from "@/components/super-admin/users-client";

export default async function SuperUsersPage({
  params,
}: PageProps<"/[locale]/users">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SuperUsersClient locale={locale} />;
}
