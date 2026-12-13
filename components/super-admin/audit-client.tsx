"use client";

import { useState } from "react";
import { ScrollText, Search } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";

export function AuditClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const { audit } = dict.superAdmin;
  const [severity, setSeverity] = useState("all");
  const [query, setQuery] = useState("");

  const logs = [
    {
      id: "aud-1",
      actor: "root@storemessage.net",
      action: isAr ? "إنشاء مساحة مستأجر جديد WABA-492019" : "Provisioned new tenant WABA-492019",
      ip: "185.24.19.8",
      severity: "info" as const,
      time: "2026-12-12 21:34:10",
    },
    {
      id: "aud-2",
      actor: "system-guard",
      action: isAr ? "رفع حد الإرسال المؤقت لمتجر أطياف" : "Elevated burst rate limit for Atyaf Fashion",
      ip: "10.0.14.22",
      severity: "warning" as const,
      time: "2026-12-12 21:18:45",
    },
    {
      id: "aud-3",
      actor: "sec-ops@storemessage.net",
      action: isAr ? "إيقاف مؤقت للمتجر #104 بسبب تجاوز الحد" : "Suspended Tenant #104 quota overflow",
      ip: "185.24.19.12",
      severity: "critical" as const,
      time: "2026-12-12 20:51:03",
    },
  ];

  const filtered = logs.filter((l) => {
    if (severity !== "all" && l.severity !== severity) return false;
    if (
      query &&
      !l.action.toLowerCase().includes(query.toLowerCase()) &&
      !l.actor.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const {
    page,
    pageSize,
    totalItems,
    totalPages,
    pageItems,
    isLoading,
    setPage,
    setPageSize,
  } = usePaginatedList(filtered, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">{audit.title}</h1>
        <p className="mt-1 text-sm text-slate-500">{audit.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-8">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.common.actions.searchPlaceholder}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-4">
          <CustomSelect
            size="sm"
            value={severity}
            onChange={setSeverity}
            options={[
              { value: "all", label: isAr ? "كل المستويات" : "All Severities" },
              { value: "info", label: "Info" },
              { value: "warning", label: "Warning" },
              { value: "critical", label: "Critical" },
            ]}
          />
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={4} />
        ) : (
        <div className="divide-y divide-slate-100">
          {pageItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ScrollText className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-950">{item.action}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">
                    {item.actor} • IP {item.ip}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge
                  tone={
                    item.severity === "critical"
                      ? "rose"
                      : item.severity === "warning"
                        ? "amber"
                        : "emerald"
                  }
                >
                  {item.severity.toUpperCase()}
                </StatusBadge>
                <span dir="ltr" className="font-mono text-[11px] text-slate-500">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
        )}
        <PaginationBar
          locale={locale}
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          totalPages={totalPages}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>
    </div>
  );
}
