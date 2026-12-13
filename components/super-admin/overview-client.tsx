"use client";

import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Globe2, Server, Zap } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { StatusBadge } from "@/components/ui/custom-fields";

export function SuperOverviewClient({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const isAr = locale === "ar";
  const { overview } = dict.superAdmin;

  const accentClasses = {
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
    sky: "border-sky-200 bg-sky-50 text-sky-700",
    violet: "border-violet-200 bg-violet-50 text-violet-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
  };

  const clusters = [
    {
      name: "ME-CENTRAL-01 (Riyadh)",
      load: 68,
      latency: "24ms",
      rps: "7,410/s",
      healthy: true,
    },
    {
      name: "EU-CENTRAL-02 (Frankfurt)",
      load: 52,
      latency: "39ms",
      rps: "4,920/s",
      healthy: true,
    },
    {
      name: "AP-SOUTH-01 (Singapore)",
      load: 81,
      latency: "51ms",
      rps: "2,490/s",
      healthy: false,
    },
  ];

  const alerts = [
    {
      title: isAr
        ? "ترقية تلقائية لحد Meta لدى متجر أطياف (100K/يوم)"
        : "Auto-upgraded Meta tier for Atyaf Fashion (100K/day)",
      time: "4m ago",
      tone: "emerald" as const,
    },
    {
      title: isAr
        ? "ارتفاع طابور الإرسال في عقدة AP-SOUTH بنسبة 81%"
        : "AP-SOUTH queue depth reached 81% threshold",
      time: "19m ago",
      tone: "amber" as const,
    },
    {
      title: isAr
        ? "تدوير مفتاح Webhook السري للمتجر #1042"
        : "Webhook HMAC secret rotated for Tenant #1042",
      time: "42m ago",
      tone: "sky" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">{overview.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{overview.subtitle}</p>
        </div>

        <Link
          href={`/${locale}/tenants`}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800"
        >
          <span>{dict.superAdmin.nav.tenants}</span>
          <ArrowUpRight className="h-4 w-4 text-emerald-400" />
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overview.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-emerald-300"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                  accentClasses[kpi.accent]
                }`}
              >
                {kpi.delta}
              </span>
            </div>
            <div className="mt-3 font-mono text-2xl font-extrabold text-slate-950">
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Clusters */}
        <div className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <Globe2 className="h-4 w-4 text-emerald-600" />
              <span>{overview.regionsTitle}</span>
            </h2>
            <span className="font-mono text-xs font-bold text-emerald-700">3/3 ONLINE</span>
          </div>

          <div className="mt-5 space-y-4">
            {clusters.map((cluster) => (
              <div
                key={cluster.name}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Server className="h-4 w-4 text-emerald-600" />
                    <span className="font-mono text-xs font-bold text-slate-900">
                      {cluster.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-slate-600">
                      {cluster.rps} • {cluster.latency}
                    </span>
                    <StatusBadge
                      tone={cluster.healthy ? "emerald" : "amber"}
                      pulse={cluster.healthy}
                    >
                      {cluster.healthy
                        ? dict.common.status.healthy
                        : dict.common.status.degraded}
                    </StatusBadge>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    style={{ width: `${cluster.load}%` }}
                    className={`h-full rounded-full ${
                      cluster.load > 75 ? "bg-amber-500" : "bg-emerald-500"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <span>{overview.alertsTitle}</span>
          </h2>

          <div className="mt-5 space-y-3">
            {alerts.map((al) => (
              <div
                key={al.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge tone={al.tone}>
                    <Zap className="h-3 w-3" />
                  </StatusBadge>
                  <span className="font-mono text-[10px] text-slate-400">{al.time}</span>
                </div>
                <p className="mt-2.5 text-xs font-semibold leading-relaxed text-slate-800">
                  {al.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
