"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { PaginationBar, usePaginatedList } from "@/components/ui/pagination-bar";
import { TableRowsSkeleton } from "@/components/ui/skeletons";
import {
  type SuperAdminRole,
  type SuperAdminUserRow,
  useSuperUsersStore,
} from "@/lib/super-users-store";

export function SuperUsersClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [users, setUsers] = useSuperUsersStore();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusBanner, setStatusBanner] = useState("");

  const filtered = users.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.nameEn.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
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

  const toggleStatus = (id: string) => {
    const target = users.find((u) => u.id === id);
    if (!target) return;
    const nextStatus = target.status === "active" ? "suspended" : "active";
    setUsers(
      users.map((u) => (u.id === id ? { ...u, status: nextStatus } : u))
    );
    setStatusBanner(
      isAr
        ? `تم ${nextStatus === "active" ? "تفعيل" : "إيقاف"} حساب مشغل السوبر أدمن ${target.name} (${target.id})`
        : `Operator ${target.nameEn} (${target.id}) is now ${nextStatus}`
    );
    setTimeout(() => setStatusBanner(""), 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold text-amber-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {isAr
                ? "فريق إدارة المنصة العليا فقط"
                : "Super Admin Platform Operators Only"}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isAr ? "مستخدمو نظام السوبر أدمن" : "Super Admin Users & Roles"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "إدارة وإنشاء حسابات فريق التشغيل والدعم والأمان داخل لوحة السوبر أدمن (منفصل تماماً عن مستخدمي لوحات التجار)."
              : "Manage and provision operators who access the Super Admin platform (strictly isolated from merchant tenant users)."}
          </p>
        </div>

        <Link
          href={`/${locale}/users/new`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-slate-800"
        >
          <Plus className="h-4 w-4 text-emerald-400" />
          <span>{isAr ? "إنشاء مستخدم سوبر أدمن" : "Create Super Admin User"}</span>
        </Link>
      </div>

      {statusBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Search & Role Filter */}
      <div className="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-7">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isAr
                ? "ابحث بالاسم، البريد، القسم، أو المعرف USR-SA..."
                : "Search by name, email, department, or USR-SA ID..."
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 ps-10 pe-4 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-0 sm:col-span-5">
          <CustomSelect
            value={roleFilter}
            onChange={setRoleFilter}
            options={[
              { value: "all", label: isAr ? "جميع أدوار السوبر أدمن" : "All Super Admin Roles" },
              { value: "Root Operator", label: "Root Operator" },
              { value: "Platform Ops", label: "Platform Ops" },
              { value: "Support Agent", label: "Support Agent" },
              { value: "Security & Audit", label: "Security & Audit" },
            ]}
          />
        </div>
      </div>

      {/* Super Admin Users Table */}
      <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {isLoading ? (
          <TableRowsSkeleton rows={pageSize} cols={6} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/90 text-slate-500">
                <tr>
                  <th className="px-5 py-4 text-start font-bold">Operator ID</th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "المشغل" : "Operator"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "القسم" : "Department"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الدور الأعلى" : "Role"}
                  </th>
                  <th className="px-5 py-4 text-start font-bold">2FA</th>
                  <th className="px-5 py-4 text-start font-bold">
                    {isAr ? "الحالة" : "Status"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((u) => (
                  <tr key={u.id} className="hover:bg-emerald-50/30">
                    <td className="px-5 py-4 font-mono font-bold text-emerald-700">
                      {u.id}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-bold text-slate-950">
                        {isAr ? u.name : u.nameEn}
                      </div>
                      <div className="text-[11px] text-slate-500">{u.email}</div>
                      <div dir="ltr" className="font-mono text-[10px] text-slate-400">
                        {u.phone}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{u.department}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100/90 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-950">
                        <ShieldCheck className="h-3 w-3 text-amber-700" />
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge tone={u.twoFactorEnabled ? "emerald" : "amber"}>
                        {u.twoFactorEnabled
                          ? isAr
                            ? "مفعّل"
                            : "Enabled"
                          : isAr
                            ? "اختياري"
                            : "Optional"}
                      </StatusBadge>
                    </td>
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
                            ? isAr
                              ? "نشط"
                              : "Active"
                            : isAr
                              ? "موقوف"
                              : "Suspended"}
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
    </div>
  );
}

export function SuperCreateUserClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const router = useRouter();
  const [users, setUsers] = useSuperUsersStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<SuperAdminRole>("Platform Ops");
  const [department, setDepartment] = useState("Infrastructure & Gateways");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [passwordMode, setPasswordMode] = useState<"invite" | "temp">("invite");
  const [tempPassword, setTempPassword] = useState("");
  const [createdUser, setCreatedUser] = useState<SuperAdminUserRow | null>(null);

  const rolePermissions: Record<SuperAdminRole, string[]> = {
    "Root Operator": isAr
      ? [
          "صلاحية كاملة على جميع المتاجر، البوابات، الخطط، والـ CMS",
          "إدارة مستخدمي السوبر أدمن وتعطيل أو تفعيل الحسابات",
          "الوصول لمفاتيح الطوارئ وإعدادات Meta Cloud الرئيسية",
        ]
      : [
          "Full access to tenants, gateways, pricing plans, and CMS",
          "Provision or suspend Super Admin platform operators",
          "Manage Meta Cloud root keys & recovery controls",
        ],
    "Platform Ops": isAr
      ? [
          "إدارة المتاجر والمستأجرين واعتماد طلبات تغيير الباقة",
          "ضبط بوابات Meta، حدود RPS، وسياسات الإعادة",
          "تحديث محتوى الموقع العام والخطط بالريال السعودي",
        ]
      : [
          "Manage tenants & approve plan renewal/change requests",
          "Configure Meta Cloud gateways, RPS limits & failover",
          "Manage website CMS & SAR pricing plans",
        ],
    "Support Agent": isAr
      ? [
          "استعراض جميع تذاكر الدعم والرد عليها وإرفاق الصور",
          "إغلاق التذاكر المحلولة أو إعادة فتحها للمتاجر",
          "معاينة سجل الأخطاء التقنية للشركات بدون كشف كلمات المرور",
        ]
      : [
          "View & reply to merchant support tickets with attachments",
          "Close resolved tickets or reopen for follow-up",
          "Inspect tenant error logs with strict password isolation",
        ],
    "Security & Audit": isAr
      ? [
          "مراجعة سجلات التدقيق الأمني وعمليات شحن المحفظة",
          "مراقبة صحة قواعد البيانات، RAM، والمعالجات",
          "رصد محاولات الدخول غير المصرح وتنبيهات الأمان",
        ]
      : [
          "Audit wallet recharges, role edits & security logs",
          "Monitor PostgreSQL, RAM, CPU & cluster health",
          "Review suspicious access & security alerts",
        ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newId = `USR-SA-${String(users.length + 1).padStart(3, "0")}`;
    const newRow: SuperAdminUserRow = {
      id: newId,
      name: name.trim(),
      nameEn: name.trim(),
      email: email.trim(),
      phone: `${countryCode} ${phone.trim() || "55 000 1122"}`,
      role,
      department,
      twoFactorEnabled,
      status: "active",
      lastActive: passwordMode === "invite" ? "Invited" : "Pending First Login",
      createdAt: "2026-12-13",
    };

    setUsers([newRow, ...users]);
    setCreatedUser(newRow);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href={`/${locale}/users`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "العودة لقائمة مستخدمي السوبر أدمن" : "Back to Super Admin Users"}</span>
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold text-slate-950">
            {isAr ? "إنشاء مستخدم جديد للسوبر أدمن" : "Create Super Admin Platform User"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "أنشئ حساباً جديداً لفريق إدارة المنصة العليا مع تحديد الدور وصلاحيات الدخول والمصادقة الثنائية."
              : "Create an operator account for the Super Admin control plane with granular role permissions and 2FA."}
          </p>
        </div>
      </div>

      {createdUser && (
        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-bold text-emerald-950 sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            <span>
              {isAr
                ? `تم إنشاء حساب السوبر أدمن ${createdUser.name} (${createdUser.id}) بنجاح وإضافته إلى قائمة مستخدمي السوبر أدمن.`
                : `Super Admin operator ${createdUser.name} (${createdUser.id}) created successfully.`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => router.push(`/${locale}/users`)}
            className="shrink-0 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {isAr ? "عرض في جدول المستخدمين" : "View in Users Table"}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <UserPlus className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "بيانات مشغل السوبر أدمن" : "Operator Account Details"}</span>
            </h2>
            <StatusBadge tone="amber">Super Admin Only</StatusBadge>
          </div>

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
              label={isAr ? "البريد الإداري الرسمي" : "Platform Work Email"}
              placeholder="operator@storemessage.net"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leadingIcon={<Mail className="h-4 w-4" />}
            />
            <PhoneCodeInput
              label={isAr ? "رقم الجوال" : "Mobile Phone"}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              value={phone}
              onChange={setPhone}
            />
            <CustomSelect
              label={isAr ? "القسم الإداري" : "Department"}
              value={department}
              onChange={setDepartment}
              options={[
                { value: "Infrastructure & Gateways", label: isAr ? "البنية التحتية وبوابات Meta" : "Infrastructure & Gateways" },
                { value: "Merchant Support Desk", label: isAr ? "فريق الدعم الفني للتجار" : "Merchant Support Desk" },
                { value: "Security & Compliance", label: isAr ? "الأمن السيبراني والتدقيق" : "Security & Compliance" },
                { value: "Executive Control", label: isAr ? "الإدارة التنفيذية" : "Executive Control" },
              ]}
            />
          </div>

          <CustomSelect
            label={isAr ? "الدور والصلاحية في السوبر أدمن" : "Super Admin Role"}
            value={role}
            onChange={(v) => setRole(v as SuperAdminRole)}
            options={[
              { value: "Root Operator", label: "Root Operator" },
              { value: "Platform Ops", label: "Platform Ops" },
              { value: "Support Agent", label: "Support Agent" },
              { value: "Security & Audit", label: "Security & Audit" },
            ]}
          />

          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-xs font-extrabold text-slate-900">
              {isAr ? "طريقة إعداد كلمة المرور والأمان" : "Password & Security Setup"}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPasswordMode("invite")}
                className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition cursor-pointer ${
                  passwordMode === "invite"
                    ? "border-emerald-500 bg-white text-emerald-950 shadow-2xs"
                    : "border-slate-200 bg-slate-100/60 text-slate-600"
                }`}
              >
                {isAr ? "إرسال رابط تفعيل آمن للمستخدم" : "Send Secure Activation Link"}
              </button>
              <button
                type="button"
                onClick={() => setPasswordMode("temp")}
                className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition cursor-pointer ${
                  passwordMode === "temp"
                    ? "border-emerald-500 bg-white text-emerald-950 shadow-2xs"
                    : "border-slate-200 bg-slate-100/60 text-slate-600"
                }`}
              >
                {isAr ? "تعيين كلمة مرور مؤقتة لأول دخول" : "Set Temporary First-Login Password"}
              </button>
            </div>

            {passwordMode === "temp" && (
              <PrecisionInput
                type="password"
                label={isAr ? "كلمة المرور المؤقتة" : "Temporary Password"}
                placeholder="••••••••••••"
                value={tempPassword}
                onChange={(e) => setTempPassword(e.target.value)}
                leadingIcon={<Lock className="h-4 w-4" />}
              />
            )}

            <ToggleSwitch
              checked={twoFactorEnabled}
              onChange={setTwoFactorEnabled}
              label={
                isAr
                  ? "إلزام المصادقة الثنائية (2FA Authenticator) عند تسجيل الدخول"
                  : "Require Two-Factor Auth (2FA) on sign-in"
              }
            />
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <Link
              href={`/${locale}/users`}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {isAr ? "إلغاء" : "Cancel"}
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white shadow-lg hover:bg-slate-800 cursor-pointer"
            >
              <KeyRound className="h-4 w-4 text-emerald-400" />
              <span>{isAr ? "إنشاء مستخدم السوبر أدمن" : "Create Super Admin User"}</span>
            </button>
          </div>
        </form>

        {/* Permissions Preview */}
        <div className="min-w-0 space-y-4 rounded-3xl border border-amber-200/80 bg-white p-4 shadow-xs sm:p-6 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-950">
              {isAr ? "صلاحيات الدور المختار" : "Role Permissions Scope"}
            </h3>
            <span className="rounded-lg bg-amber-100 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-900">
              {role}
            </span>
          </div>

          <ul className="space-y-2.5 text-xs text-slate-700">
            {rolePermissions[role].map((perm) => (
              <li
                key={perm}
                className="flex items-start gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{perm}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-[11px] leading-relaxed text-emerald-950">
            {isAr
              ? "ملاحظة: حسابات هذه الصفحة مخصصة لفريق تشغيل السوبر أدمن فقط. لإضافة مديري المتاجر والموظفين، يتم ذلك من داخل لوحة التاجر (Admin)."
              : "Operators created here can only access the Super Admin platform. Store/Merchant users are created inside the Merchant Admin portal."}
          </div>
        </div>
      </div>
    </div>
  );
}
