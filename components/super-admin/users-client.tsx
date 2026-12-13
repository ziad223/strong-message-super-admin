"use client";

import { useState } from "react";
import { Building2, CheckCircle2, Plus, Search, ShieldCheck, Users, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  CustomSelect,
  type SelectOption,
  SmartRelationalSelect,
} from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import { useTenantsStore } from "@/lib/tenants-data";

interface PlatformUserRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  scope: "super-admin" | "admin";
  tenantId?: string;
  tenantName?: string;
  role: string;
  status: "active" | "suspended";
  lastActive: string;
}

export function SuperUsersClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [tenants, setTenants] = useTenantsStore();
  const [search, setSearch] = useState("");
  const [scopeFilter, setScopeFilter] = useState<"all" | "super-admin" | "admin">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");

  // Form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState<"super-admin" | "admin">("admin");
  const [selectedTenantId, setSelectedTenantId] = useState("t-101");
  const [role, setRole] = useState("Owner");

  const [users, setUsers] = useState<PlatformUserRow[]>([
    {
      id: "USR-SA-001",
      name: isAr ? "طارق المنصور" : "Tariq Al-Mansoor",
      email: "root@storemessage.net",
      phone: "+966 55 842 9010",
      scope: "super-admin",
      role: "Root Operator",
      status: "active",
      lastActive: "Online",
    },
    {
      id: "USR-SA-002",
      name: isAr ? "خالد السبيعي" : "Khaled Al-Subaie",
      email: "sec-ops@storemessage.net",
      phone: "+966 50 998 1122",
      scope: "super-admin",
      role: "Security & Audit",
      status: "active",
      lastActive: "14m ago",
    },
    {
      id: "USR-ADM-101",
      name: isAr ? "سارة المنصور" : "Sarah Al-Mansoor",
      email: "sarah@nukhba.sa",
      phone: "+966 55 842 9010",
      scope: "admin",
      tenantId: "t-101",
      tenantName: isAr ? "متجر نخبة العود" : "Nukhba Oud Store",
      role: "Owner",
      status: "active",
      lastActive: "2m ago",
    },
    {
      id: "USR-ADM-102",
      name: isAr ? "عمر الحربي" : "Omar Al-Harbi",
      email: "omar@nukhba.sa",
      phone: "+966 50 441 8821",
      scope: "admin",
      tenantId: "t-101",
      tenantName: isAr ? "متجر نخبة العود" : "Nukhba Oud Store",
      role: "Supervisor",
      status: "active",
      lastActive: "18m ago",
    },
    {
      id: "USR-ADM-201",
      name: isAr ? "نورة القاسمي" : "Noura Al-Qasimi",
      email: "noura@atyaf.ae",
      phone: "+971 50 912 4400",
      scope: "admin",
      tenantId: "t-102",
      tenantName: isAr ? "مجموعة أطياف للأزياء" : "Atyaf Fashion Group",
      role: "Owner",
      status: "active",
      lastActive: "10m ago",
    },
  ]);

  const tenantOptions: SelectOption[] = tenants.map((t) => ({
    value: t.id,
    label: isAr ? t.name : t.nameEn,
    badge: t.wabaId,
    description: `${t.plan.toUpperCase()} • ${t.email}`,
    icon: <Building2 className="h-3.5 w-3.5" />,
  }));

  const filtered = users.filter((u) => {
    if (scopeFilter !== "all" && u.scope !== scopeFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        (u.tenantName?.toLowerCase().includes(q) ?? false)
      );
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

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const prefix = scope === "super-admin" ? "USR-SA" : "USR-ADM";
    const newId = `${prefix}-${Math.floor(500 + Math.random() * 499)}`;
    const matchedTenant = tenants.find((t) => t.id === selectedTenantId);

    const created: PlatformUserRow = {
      id: newId,
      name: name.trim(),
      email: email.trim(),
      phone: `${countryCode} ${phone || "55 000 1122"}`,
      scope,
      tenantId: scope === "admin" ? matchedTenant?.id : undefined,
      tenantName:
        scope === "admin"
          ? isAr
            ? matchedTenant?.name
            : matchedTenant?.nameEn
          : undefined,
      role,
      status: "active",
      lastActive: "Invited",
    };

    setUsers([created, ...users]);

    // Sync into company profile users if Tenant Admin
    if (scope === "admin" && matchedTenant) {
      setTenants(
        tenants.map((t) =>
          t.id === matchedTenant.id
            ? {
                ...t,
                seatsUsed: t.seatsUsed + 1,
                users: [
                  {
                    id: newId,
                    name: created.name,
                    email: created.email,
                    phone: created.phone,
                    role:
                      role === "Supervisor" || role === "Agent" || role === "Billing"
                        ? role
                        : "Owner",
                    status: "active",
                    lastActive: "Invited",
                  },
                  ...t.users,
                ],
              }
            : t
        )
      );
    }

    setName("");
    setEmail("");
    setPhone("");
    setModalOpen(false);
    setToast(
      isAr
        ? `تم إنشاء المستخدم ${created.name} (${newId}) وإرسال رابط تعيين كلمة المرور لبريده`
        : `Created ${created.name} (${newId}) and sent secure password setup link`
    );
    setTimeout(() => setToast(""), 3500);
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "suspended" : "active" }
          : u
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            {isAr ? "إدارة المستخدمين (السوبر أدمن والمتاجر)" : "Users Management (Super & Tenant Admins)"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "أضف مستخدمين جدد بصلاحيات سوبر أدمن أو أدمن شركة مع عزل تام لكلمات المرور."
              : "Provision Super Admin operators or Tenant Admin users with strict password isolation."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-emerald-400" />
          <span>{isAr ? "إضافة مستخدم جديد" : "Add New User"}</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          <span>{toast}</span>
        </div>
      )}

      {/* Search & Scope Filter */}
      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-7">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isAr ? "ابحث بالاسم، البريد، المعرف USR، أو الشركة..." : "Search by name, email, USR ID, or tenant..."
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-5">
          <CustomSelect
            value={scopeFilter}
            onChange={(v) => setScopeFilter(v as "all" | "super-admin" | "admin")}
            options={[
              { value: "all", label: isAr ? "جميع المستخدمين" : "All Users" },
              { value: "super-admin", label: isAr ? "فريق السوبر أدمن" : "Super Admin Operators" },
              { value: "admin", label: isAr ? "مستخدمو لوحة الأدمن" : "Tenant Admin Users" },
            ]}
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={5} />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
              <tr>
                <th className="px-5 py-4 text-start font-bold">User ID</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "المستخدم" : "User"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "النطاق / الشركة" : "Scope / Tenant"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "الدور" : "Role"}</th>
                <th className="px-5 py-4 text-start font-bold">{isAr ? "الحالة" : "Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageItems.map((u) => (
                <tr key={u.id} className="hover:bg-emerald-50/30">
                  <td className="px-5 py-4 font-mono font-bold text-emerald-700">{u.id}</td>
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-950">{u.name}</div>
                    <div className="text-[11px] text-slate-500">{u.email}</div>
                  </td>
                  <td className="px-5 py-4">
                    {u.scope === "super-admin" ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                        <ShieldCheck className="h-3 w-3" />
                        Super Admin
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-800">
                        <Users className="h-3 w-3 text-emerald-600" />
                        {u.tenantName}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 font-mono font-semibold text-slate-700">{u.role}</td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleStatus(u.id)}
                      className="cursor-pointer"
                    >
                      <StatusBadge
                        tone={u.status === "active" ? "emerald" : "rose"}
                        pulse={u.status === "active"}
                      >
                        {u.status === "active"
                          ? isAr ? "نشط" : "Active"
                          : isAr ? "موقوف" : "Suspended"}
                      </StatusBadge>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

      {/* Add User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-slate-950">
                {isAr ? "إضافة مستخدم (سوبر أو أدمن)" : "Add User (Super or Tenant Admin)"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="mt-5 space-y-4">
              <CustomSelect
                label={isAr ? "نوع الحساب" : "Account Scope"}
                value={scope}
                onChange={(v) => {
                  const s = v as "super-admin" | "admin";
                  setScope(s);
                  setRole(s === "super-admin" ? "Platform Ops" : "Owner");
                }}
                options={[
                  {
                    value: "admin",
                    label: isAr ? "مستخدم لوحة التاجر (Admin)" : "Merchant Admin User",
                  },
                  {
                    value: "super-admin",
                    label: isAr ? "مستخدم سوبر أدمن (Super Admin)" : "Super Admin Operator",
                  },
                ]}
              />

              {scope === "admin" && (
                <SmartRelationalSelect
                  label={isAr ? "ربط بالشركة (بحث + إضافة سريعة)" : "Assign to Company"}
                  value={selectedTenantId}
                  onChange={setSelectedTenantId}
                  options={tenantOptions}
                  placeholder={isAr ? "ابحث واختر الشركة..." : "Search tenant company..."}
                  searchPlaceholder={isAr ? "ابحث باسم المتجر أو WABA..." : "Search tenant..."}
                  quickAddTitle={isAr ? "إضافة شركة سريعة" : "Quick Add Tenant"}
                  quickAddLabelPlaceholder={isAr ? "اسم الشركة الجديدة..." : "Company name..."}
                  quickAddMetaPlaceholder="owner@company.sa"
                  quickAddButtonLabel={isAr ? "إضافة واختيار" : "Add & Select"}
                  onQuickAdd={({ label: l, meta }) => {
                    const id = `t-${Date.now()}`;
                    const waba = `WABA-${Math.floor(100000 + Math.random() * 899999)}`;
                    setTenants([
                      {
                        id,
                        name: l,
                        nameEn: l,
                        email: meta || "owner@store.sa",
                        wabaId: waba,
                        phone: "+966 55 001 2290",
                        plan: "growth",
                        used: 0,
                        quota: 35000,
                        quality: "GREEN",
                        status: "active",
                        ownerName: l,
                        ownerUserId: "USR-NEW",
                        crNumber: "1010991100",
                        taxNumber: "310991100000003",
                        storePlatform: "Salla",
                        city: isAr ? "الرياض" : "Riyadh",
                        walletSar: 0,
                        seatsUsed: 0,
                        seatsLimit: 15,
                        wabaNumbers: 1,
                        wabaLimit: 2,
                        joinedAt: "2026-12-13",
                        renewalDate: "2027-01-13",
                        users: [],
                        rechargeLogs: [],
                        planRequests: [],
                        errorLogs: [],
                      },
                      ...tenants,
                    ]);
                    return { value: id, label: l, badge: waba };
                  }}
                />
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <PrecisionInput
                  required
                  label={isAr ? "الاسم الكامل" : "Full Name"}
                  placeholder={isAr ? "مثال: بندر القحطاني" : "Bandar Al-Qahtani"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <PrecisionInput
                  required
                  type="email"
                  label={isAr ? "البريد الإلكتروني" : "Email"}
                  placeholder="user@company.sa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <PhoneCodeInput
                label={isAr ? "رقم الجوال" : "Mobile Phone"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />

              <CustomSelect
                label={isAr ? "الدور والصلاحية" : "Role"}
                value={role}
                onChange={setRole}
                options={
                  scope === "super-admin"
                    ? [
                        { value: "Root Operator", label: "Root Operator" },
                        { value: "Platform Ops", label: "Platform Ops" },
                        { value: "Support Agent", label: "Support Agent" },
                        { value: "Security & Audit", label: "Security & Audit" },
                      ]
                    : [
                        { value: "Owner", label: isAr ? "مالك المتجر (Owner)" : "Owner" },
                        { value: "Supervisor", label: isAr ? "مشرف (Supervisor)" : "Supervisor" },
                        { value: "Billing", label: isAr ? "مسؤول مالية (Billing)" : "Billing" },
                        { value: "Agent", label: isAr ? "موظف محادثات (Agent)" : "Agent" },
                      ]
                }
              />

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-[11px] font-medium text-emerald-900">
                {isAr
                  ? "يتم إرسال رابط تفعيل آمن للمستخدم لتعيين كلمة مروره بنفسه بدون أن يطلع السوبر أدمن عليها."
                  : "A secure activation link is emailed so the user sets their own password privately."}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "إنشاء وإرسال الدعوة" : "Create & Invite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
