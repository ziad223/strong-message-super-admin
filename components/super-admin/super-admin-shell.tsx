"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bell,
  Building2,
  CreditCard,
  ExternalLink,
  Globe,
  LayoutDashboard,
  Menu,
  ScrollText,
  Server,
  ShieldCheck,
  UserCircle,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { NotificationsMenu, ProfileMenu } from "@/components/ui/profile-menu";
import { StatusBadge } from "@/components/ui/custom-fields";
import { getAdminUrl, getWebsiteUrl } from "@/lib/app-urls";

interface SuperAdminShellProps {
  locale: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}

export function SuperAdminShell({ locale, dict, children }: SuperAdminShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    {
      href: `/${locale}`,
      label: dict.superAdmin.nav.overview,
      icon: Activity,
      exact: true,
    },
    {
      href: `/${locale}/tenants`,
      label: dict.superAdmin.nav.tenants,
      icon: Building2,
      badge: "1,284",
    },
    {
      href: `/${locale}/gateways`,
      label: dict.superAdmin.nav.gateways,
      icon: Server,
    },
    {
      href: `/${locale}/plans`,
      label: dict.superAdmin.nav.plans,
      icon: CreditCard,
    },
    {
      href: `/${locale}/website`,
      label: locale === "ar" ? "إدارة الموقع والـ CMS" : "Website & CMS",
      icon: Globe,
    },
    {
      href: `/${locale}/audit`,
      label: dict.superAdmin.nav.audit,
      icon: ScrollText,
    },
    {
      href: `/${locale}/notifications`,
      label: locale === "ar" ? "الإشعارات" : "Notifications",
      icon: Bell,
      badge: "3",
    },
    {
      href: `/${locale}/profile`,
      label: locale === "ar" ? "الملف الشخصي" : "Profile",
      icon: UserCircle,
    },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="px-2 pb-5">
          <BrandLogo
            locale={locale}
            subtitle={dict.superAdmin.brandSub}
            href={`/${locale}`}
          />
        </div>

        {/* Light Executive Clearance Card */}
        <div className="mb-5 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-emerald-50/70 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-amber-800">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
              {dict.superAdmin.clearanceBadge}
            </span>
            <StatusBadge tone="emerald" pulse>
              99.98%
            </StatusBadge>
          </div>
          <div className="mt-2 font-mono text-[11px] font-semibold text-slate-600">
            Cluster: ME-CENTRAL-01
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-slate-950 text-white shadow-md shadow-slate-950/15"
                    : "text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-950"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${active ? "text-emerald-400" : "text-slate-400"}`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200/80 pt-4">
        <a
          href={getAdminUrl(locale)}
          className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100"
        >
          <span className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4 text-emerald-600" />
            <span>{dict.common.portals.admin}</span>
          </span>
          <ExternalLink className="h-3.5 w-3.5 text-emerald-600" />
        </a>

        <a
          href={getWebsiteUrl(locale)}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span>{dict.common.portals.website}</span>
          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7f6] text-slate-900 bg-grid-emerald">
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-68 border-e border-slate-200/85 bg-white/95 backdrop-blur-xl lg:block">
        {sidebarContent}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 border-e border-slate-200 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 end-4 rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="min-w-0 overflow-x-hidden lg:ps-68">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/85 px-3 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-700 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>META-GRAPH-PROXY: OK</span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700">RPS: 14,820/s</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <NotificationsMenu locale={locale} variant="super-admin" />
            <LanguageSwitcher locale={locale} label={dict.common.langSwitchLabel} />
            <ProfileMenu locale={locale} variant="super-admin" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl min-w-0 px-3 py-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
