import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { SuperCreateUserClient } from "@/components/super-admin/users-client";

export default async function SuperCreateUserPage({
  params,
}: PageProps<"/[locale]/users/new">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SuperCreateUserClient locale={locale} />;
}
