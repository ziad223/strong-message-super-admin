"use client";

import { useState } from "react";
import { getAdminUrl } from "@/lib/app-urls";
import { Building2, Download, Edit3, ExternalLink, Plus, Search, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
} from "@/components/ui/custom-fields";

interface TenantRow {
  id: string;
  name: string;
  email: string;
  wabaId: string;
  phone: string;
  plan: "starter" | "growth" | "enterprise";
  used: number;
  quota: number;
  quality: "GREEN" | "YELLOW";
  status: "active" | "suspended";
}

export function TenantsClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const { tenants } = dict.superAdmin;

  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTenant, setEditingTenant] = useState<TenantRow | null>(null);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [newPhone, setNewPhone] = useState("");
  const [newPlan, setNewPlan] = useState<"starter" | "growth" | "enterprise">("growth");
  const [newRegion, setNewRegion] = useState("me-central");
  const [newLimit, setNewLimit] = useState(35000);

  const [rows, setRows] = useState<TenantRow[]>([
    {
      id: "t-101",
      name: isAr ? "متجر نخبة العود" : "Nukhba Oud Store",
      email: "ops@nukhba.sa",
      wabaId: "WABA-492019",
      phone: "+966 55 842 9010",
      plan: "growth",
      used: 28400,
      quota: 35000,
      quality: "GREEN",
      status: "active",
    },
    {
      id: "t-102",
      name: isAr ? "مجموعة أطياف للأزياء" : "Atyaf Fashion Group",
      email: "tech@atyaf.ae",
      wabaId: "WABA-881204",
      phone: "+971 50 912 4400",
      plan: "enterprise",
      used: 142000,
      quota: 250000,
      quality: "GREEN",
      status: "active",
    },
    {
      id: "t-103",
      name: isAr ? "مجمع رعاية الطبي" : "Riaya Medical Center",
      email: "it@riaya.med.sa",
      wabaId: "WABA-330912",
      phone: "+966 50 119 3022",
      plan: "growth",
      used: 19200,
      quota: 35000,
      quality: "YELLOW",
      status: "active",
    },
    {
      id: "t-104",
      name: isAr ? "متجر وميض للالكترونيات" : "Wameed Electronics",
      email: "admin@wameed.eg",
      wabaId: "WABA-109482",
      phone: "+20 10 2231 8900",
      plan: "starter",
      used: 4950,
      quota: 5000,
      quality: "GREEN",
      status: "suspended",
    },
  ]);

  const planFilterOptions = [
    { value: "all", label: isAr ? "جميع الباقات" : "All Plans" },
    { value: "starter", label: "Starter" },
    { value: "growth", label: "Growth" },
    { value: "enterprise", label: "Enterprise" },
  ];

  const statusFilterOptions = [
    { value: "all", label: isAr ? "جميع الحالات" : "All Statuses" },
    { value: "active", label: dict.common.status.active },
    { value: "suspended", label: dict.common.status.suspended },
  ];

  const regionOptions = [
    { value: "me-central", label: "ME-Central (Riyadh)", badge: "24ms" },
    { value: "eu-central", label: "EU-Central (Frankfurt)", badge: "GDPR" },
    { value: "ap-south", label: "AP-South (Singapore)" },
  ];

  const filtered = rows.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch =
      r.name.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.wabaId.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (planFilter !== "all" && r.plan !== planFilter) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  const toggleStatus = (id: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "active" ? "suspended" : "active" }
          : r
      )
    );
  };

  const handleProvision = (e: React.FormEvent) => {
    e.preventDefault();
    const created: TenantRow = {
      id: `t-${Date.now()}`,
      name: newName || (isAr ? "متجر جديد" : "New Store Tenant"),
      email: newEmail || "owner@store.sa",
      wabaId: `WABA-${Math.floor(100000 + Math.random() * 899999)}`,
      phone: `${countryCode} ${newPhone || "55 001 2290"}`,
      plan: newPlan,
      used: 0,
      quota: newLimit,
      quality: "GREEN",
      status: "active",
    };
    setRows([created, ...rows]);
    setNewName("");
    setNewEmail("");
    setNewPhone("");
    setModalOpen(false);
  };

  const exportTenantsCsv = () => {
    const header = "Store,Email,WABA_ID,Phone,Plan,Used,Quota,Quality,Status\n";
    const body = filtered
      .map(
        (r) =>
          `"${r.name}","${r.email}","${r.wabaId}","${r.phone}","${r.plan}",${r.used},${r.quota},"${r.quality}","${r.status}"`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "store-message-tenants.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">{tenants.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{tenants.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exportTenantsCsv}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-4 w-4 text-emerald-600" />
            <span>{dict.common.actions.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 hover:brightness-110 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{tenants.provisionBtn}</span>
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative sm:col-span-6">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.common.actions.searchPlaceholder}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="sm:col-span-3">
          <CustomSelect
            value={planFilter}
            onChange={setPlanFilter}
            options={planFilterOptions}
            size="sm"
          />
        </div>
        <div className="sm:col-span-3">
          <CustomSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusFilterOptions}
            size="sm"
          />
        </div>
      </div>

      {/* Directory Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
              <tr>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.store}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.wabaId}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.plan}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.usage}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.quality}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.status}</th>
                <th className="px-5 py-4 text-start font-bold">{tenants.tableHeaders.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((row) => {
                const pct = Math.min(100, Math.round((row.used / row.quota) * 100));
                return (
                  <tr key={row.id} className="hover:bg-emerald-50/35">
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-950">{row.name}</div>
                      <div className="text-[11px] text-slate-500">{row.email}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-mono text-[11px] font-bold text-emerald-700">
                        {row.wabaId}
                      </div>
                      <div dir="ltr" className="font-mono text-[11px] text-slate-500">
                        {row.phone}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-slate-700">
                        {row.plan}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="w-32">
                        <div className="mb-1 flex justify-between font-mono text-[10px] text-slate-600">
                          <span>{row.used.toLocaleString("en-US")}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            style={{ width: `${pct}%` }}
                            className={`h-full rounded-full ${
                              pct > 90 ? "bg-amber-500" : "bg-emerald-500"
                            }`}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge tone={row.quality === "GREEN" ? "emerald" : "amber"}>
                        {row.quality}
                      </StatusBadge>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => toggleStatus(row.id)}
                        className="cursor-pointer"
                        title="Toggle Active / Suspended"
                      >
                        <StatusBadge
                          tone={row.status === "active" ? "emerald" : "rose"}
                          pulse={row.status === "active"}
                        >
                          {row.status === "active"
                            ? dict.common.status.active
                            : dict.common.status.suspended}
                        </StatusBadge>
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingTenant({ ...row })}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Edit3 className="h-3 w-3 text-emerald-600" />
                          <span>{isAr ? "تعديل" : "Edit"}</span>
                        </button>
                        <a
                          href={getAdminUrl(locale)}
                          className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                        >
                          <span>/admin</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Provision Tenant Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Building2 className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {tenants.modal.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProvision} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <PrecisionInput
                  label={tenants.modal.storeName}
                  placeholder="Sidra Store"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <PrecisionInput
                  type="email"
                  label={tenants.modal.ownerEmail}
                  placeholder="admin@sidra.sa"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>

              <PhoneCodeInput
                label={tenants.modal.phoneCode}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={newPhone}
                onChange={setNewPhone}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <CustomSelect
                  label={tenants.modal.planTier}
                  value={newPlan}
                  onChange={(v) => setNewPlan(v as "starter" | "growth" | "enterprise")}
                  options={[
                    { value: "starter", label: isAr ? "انطلاقة المتاجر (189 ر.س/شهر)" : "Starter (189 SAR/mo)" },
                    { value: "growth", label: isAr ? "نمو الأعمال (489 ر.س/شهر)" : "Growth (489 SAR/mo)" },
                    { value: "enterprise", label: isAr ? "المؤسسات (1,299 ر.س/شهر)" : "Enterprise (1,299 SAR/mo)" },
                  ]}
                />
                <CustomSelect
                  label={tenants.modal.metaRegion}
                  value={newRegion}
                  onChange={setNewRegion}
                  options={regionOptions}
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{tenants.modal.monthlyLimit}</span>
                  <span className="font-mono font-bold text-emerald-700">
                    {newLimit.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={250000}
                  step={5000}
                  value={newLimit}
                  onChange={(e) => setNewLimit(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer rounded-lg bg-emerald-200 accent-emerald-600"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {dict.common.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {tenants.modal.createTenantBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Edit Tenant Modal */}
      {editingTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-[28px] border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-base font-extrabold text-slate-950">
                {isAr ? "تعديل باقة وحصة المتجر" : "Manage Tenant Quota & Plan"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingTenant(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRows((prev) =>
                  prev.map((r) => (r.id === editingTenant.id ? editingTenant : r))
                );
                setEditingTenant(null);
              }}
              className="mt-5 space-y-4"
            >
              <PrecisionInput
                label={tenants.modal.storeName}
                value={editingTenant.name}
                onChange={(e) =>
                  setEditingTenant({ ...editingTenant, name: e.target.value })
                }
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <CustomSelect
                  label={tenants.modal.planTier}
                  value={editingTenant.plan}
                  onChange={(v) =>
                    setEditingTenant({
                      ...editingTenant,
                      plan: v as "starter" | "growth" | "enterprise",
                    })
                  }
                  options={[
                    { value: "starter", label: isAr ? "انطلاقة (189 ر.س)" : "Starter (189 SAR)" },
                    { value: "growth", label: isAr ? "نمو (489 ر.س)" : "Growth (489 SAR)" },
                    { value: "enterprise", label: isAr ? "مؤسسات (1,299 ر.س)" : "Enterprise (1,299 SAR)" },
                  ]}
                />
                <CustomSelect
                  label={tenants.tableHeaders.quality}
                  value={editingTenant.quality}
                  onChange={(v) =>
                    setEditingTenant({
                      ...editingTenant,
                      quality: v as "GREEN" | "YELLOW",
                    })
                  }
                  options={[
                    { value: "GREEN", label: "GREEN" },
                    { value: "YELLOW", label: "YELLOW" },
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{tenants.modal.monthlyLimit}</span>
                  <span className="font-mono font-bold text-emerald-700">
                    {editingTenant.quota.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={500000}
                  step={5000}
                  value={editingTenant.quota}
                  onChange={(e) =>
                    setEditingTenant({
                      ...editingTenant,
                      quota: Number(e.target.value),
                    })
                  }
                  className="mt-3 h-2 w-full cursor-pointer rounded-lg bg-emerald-200 accent-emerald-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTenant(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {dict.common.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {dict.common.actions.saveChanges}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
